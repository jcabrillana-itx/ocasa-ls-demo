"""
Carga la knowledge de OCASA Life Sciences en Genesys Cloud (Knowledge API v2).

Crea, por cada idioma del JSON: la knowledge base, sus categorías, los artículos
(con preguntas alternativas), el contenido de cada artículo y lo publica.

Requisitos
  - Python 3.8+ (solo librería estándar).
  - Un OAuth client "Client Credentials" con un rol que tenga:
      knowledge:knowledgebase:add, knowledge:category:add,
      knowledge:document:add, knowledge:document:edit,
      knowledge:documentVersion:add

Uso (PowerShell)
  $env:GENESYS_CLIENT_ID = "..."
  $env:GENESYS_CLIENT_SECRET = "..."
  python cargar_kb.py --dry-run          # arma todo y muestra qué haría, sin llamar a Genesys
  python cargar_kb.py                    # crea y publica ES y EN
  python cargar_kb.py --only es          # solo español
  python cargar_kb.py --no-publish       # deja los artículos en borrador

Región por defecto: US East (mypurecloud.com). Otra: --region usw2.pure.cloud, etc.
"""
import argparse
import base64
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))


# ---------- Conversión de bloques simples al formato DocumentBody de Genesys ----------

def text_block(text, hyperlink=None):
    t = {"text": text}
    if hyperlink:
        t["hyperlink"] = hyperlink
    return {"type": "Text", "text": t}


def to_document_body(blocks):
    out = []
    for b in blocks:
        if "p" in b:
            out.append({"type": "Paragraph", "paragraph": {"blocks": [text_block(b["p"])]}})
        elif "ul" in b:
            out.append({"type": "UnorderedList", "list": {"blocks": [
                {"type": "ListItem", "blocks": [text_block(item)]} for item in b["ul"]
            ]}})
        elif "link" in b:
            out.append({"type": "Paragraph", "paragraph": {"blocks": [
                text_block(b["link"]["text"], b["link"]["url"])
            ]}})
        else:
            raise ValueError("Bloque desconocido: %r" % b)
    return {"blocks": out}


# ---------- Cliente HTTP mínimo ----------

class Genesys:
    def __init__(self, region, client_id, client_secret, dry_run=False):
        self.api = "https://api." + region
        self.login = "https://login." + region
        self.dry_run = dry_run
        self.token = None
        self._fake = 0
        if not dry_run:
            self._auth(client_id, client_secret)

    def _auth(self, cid, secret):
        basic = base64.b64encode(("%s:%s" % (cid, secret)).encode()).decode()
        req = urllib.request.Request(
            self.login + "/oauth/token",
            data=b"grant_type=client_credentials",
            headers={"Authorization": "Basic " + basic,
                     "Content-Type": "application/x-www-form-urlencoded"})
        with urllib.request.urlopen(req) as r:
            self.token = json.load(r)["access_token"]

    def post(self, path, body):
        if self.dry_run:
            self._fake += 1
            return {"id": "dry-%d" % self._fake}
        data = json.dumps(body).encode("utf-8")
        for attempt in range(5):
            req = urllib.request.Request(
                self.api + path, data=data, method="POST",
                headers={"Authorization": "Bearer " + self.token,
                         "Content-Type": "application/json"})
            try:
                with urllib.request.urlopen(req) as r:
                    raw = r.read()
                    return json.loads(raw) if raw else {}
            except urllib.error.HTTPError as e:
                if e.code == 429 and attempt < 4:
                    time.sleep(int(e.headers.get("Retry-After", "3")))
                    continue
                detail = e.read().decode("utf-8", "replace")
                raise RuntimeError("POST %s -> %s\n%s\nBody: %s" % (path, e.code, detail, json.dumps(body)[:800]))


# ---------- Carga ----------

def load_kb(g, kb, publish):
    base = "/api/v2/knowledge/knowledgebases"
    print("\n== %s (%s) ==" % (kb["name"], kb["language"]))
    kb_resp = g.post(base, {"name": kb["name"], "description": kb.get("description", ""),
                            "coreLanguage": kb["language"]})
    kb_id = kb_resp["id"]
    print("  knowledge base: %s" % kb_id)

    cat_ids = {}
    for key, name in kb["categories"].items():
        cat_ids[key] = g.post("%s/%s/categories" % (base, kb_id), {"name": name})["id"]
        print("  categoría: %-40s %s" % (name, cat_ids[key]))

    result = {"knowledgeBaseId": kb_id, "categories": cat_ids, "documents": {}}
    for a in kb["articles"]:
        doc = g.post("%s/%s/documents" % (base, kb_id), {
            "title": a["title"],
            "visible": True,
            "categoryId": cat_ids[a["category"]],
            "externalId": "ocasa-ls-%s-%s" % (kb["key"], a["id"]),
            "alternatives": [{"phrase": p, "autocomplete": True} for p in a["alternatives"]],
        })
        doc_id = doc["id"]
        g.post("%s/%s/documents/%s/variations" % (base, kb_id, doc_id), {
            "name": "Default",
            "contexts": [],
            "body": to_document_body(a["body"]),
        })
        if publish:
            g.post("%s/%s/documents/%s/versions" % (base, kb_id, doc_id), {})
        result["documents"][a["id"]] = doc_id
        print("  %s %s" % ("publicado" if publish else "borrador ", a["title"]))
    return result


def main():
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--file", default=os.path.join(HERE, "ocasa-ls-kb.json"))
    ap.add_argument("--region", default=os.environ.get("GENESYS_REGION", "mypurecloud.com"),
                    help="Dominio de la región, p. ej. mypurecloud.com, usw2.pure.cloud, sae1.pure.cloud")
    ap.add_argument("--only", choices=["es", "en"], help="Cargar un solo idioma")
    ap.add_argument("--no-publish", action="store_true", help="Dejar los artículos en borrador")
    ap.add_argument("--dry-run", action="store_true", help="No llama a Genesys; valida y muestra qué haría")
    args = ap.parse_args()

    with open(args.file, encoding="utf-8") as f:
        data = json.load(f)
    kbs = [k for k in data["knowledgeBases"] if not args.only or k["key"] == args.only]

    cid = os.environ.get("GENESYS_CLIENT_ID")
    secret = os.environ.get("GENESYS_CLIENT_SECRET")
    if not args.dry_run and not (cid and secret):
        sys.exit("Faltan GENESYS_CLIENT_ID / GENESYS_CLIENT_SECRET (o usá --dry-run).")

    g = Genesys(args.region, cid, secret, dry_run=args.dry_run)
    results = {}
    for kb in kbs:
        results[kb["key"]] = load_kb(g, kb, publish=not args.no_publish)

    if args.dry_run:
        sample = kbs[0]["articles"][0]
        print("\n[dry-run] Ejemplo de body de variación para '%s':" % sample["title"])
        print(json.dumps(to_document_body(sample["body"]), ensure_ascii=False, indent=2)[:1500])
    else:
        out = os.path.join(HERE, "resultado-carga.json")
        with open(out, "w", encoding="utf-8") as f:
            json.dump(results, f, ensure_ascii=False, indent=2)
        print("\nIDs guardados en %s" % out)


if __name__ == "__main__":
    main()
