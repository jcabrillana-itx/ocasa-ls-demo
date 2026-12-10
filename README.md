# Demo OCASA Life Sciences – Web Messaging + Predictive Engagement

Maqueta de la sección Life Sciences, con estructura, colores y líneas de servicio tomados de https://ocasa.com/life-sciences/es/ (uso interno para la demo de Genesys Cloud).
Alcance según la minuta del 2/12/2026: Web Messaging, bot tradicional, Predictive Engagement, segmentación B2B/B2C, ES/EN.

## Contenido

| Archivo | Qué es |
|---|---|
| `index.html`, `soluciones.html`, `contacto.html` | Inicio, Soluciones y Contacto (sin formulario: abre el asistente) |
| `clinical-logistics.html`, `gxp-depot.html`, `patient-care.html`, `medtech-pharma.html` | Las 4 líneas de servicio del sitio actual (contenido en `SERVICES` dentro de `site.js`) |
| `assets/genesys-config.js` | **Región y Deployment ID** del Messenger (ya cargados) |
| `assets/site.js` | Idioma ES/EN, header/footer, carga del Messenger, eventos de Journey y datos para el bot |
| `docs/01-diseno-bot.md` | Árbol del bot ES/EN listo para armar en Architect |
| `docs/02-predictive-engagement.md` | Segmentos, outcome y action maps |
| `docs/03-guion-demo.md` | Guion de la demo y preguntas probables |
| `docs/04-knowledge.md` | Knowledge ES/EN: cómo cargarla y conectarla al bot |
| `kb/ocasa-ls-kb.json`, `kb/cargar_kb.py` | Artículos de la knowledge y script de carga por API |

## Puesta en marcha

1. En la org demo: crear Messenger Configuration + Deployment (ver `docs/02`), el bot y el Inbound Message Flow (ver `docs/01`).
2. `assets/genesys-config.js` ya tiene región US East (`use1`) y el Deployment ID `066eb173-…4481`.
3. Servir la carpeta por HTTP (no abrir con doble click: `file://` no sirve para Messenger):

   ```powershell
   python -m http.server 8080
   ```

   y abrir http://localhost:8080
4. **El deployment restringe dominios** (hoy permite shopgenesys, interaxa.com, pse, soi y jcabrillana-itx.github.io): agregar `localhost` para probar en local. Para mostrarla desde otra máquina, publicar la carpeta en un hosting estático (GitHub Pages, Netlify, Azure Static Web Apps) y agregar ese dominio.

Sin Deployment ID la web funciona igual: aparece un aviso abajo a la derecha y los eventos de Journey se muestran en la consola del navegador.

## Idioma

Botón ES/EN arriba a la derecha, o `?lang=en` en la URL. El idioma se manda al bot como `ls_idioma`.
