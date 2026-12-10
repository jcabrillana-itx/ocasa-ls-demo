# OCASA Life Sciences – Knowledge para el bot

Dos knowledge bases en Genesys Cloud (Knowledge Workbench V2), con el mismo contenido en cada idioma:

| Knowledge base | Idioma | Artículos | Categorías |
|---|---|---|---|
| OCASA Life Sciences - ES | es-US | 24 | Sobre OCASA LS · Servicios · Red y cobertura · Contacto y cotizaciones · Envíos personales y otras consultas |
| OCASA Life Sciences - EN | en-US | 24 | Mismas categorías en inglés |

- **Contenido:** [kb/ocasa-ls-kb.json](../kb/ocasa-ls-kb.json), redactado a partir de https://ocasa.com/life-sciences/ (Inicio, Nosotros, Red, Contacto y las 4 líneas de servicio). Cada artículo tiene título, 3 a 6 preguntas alternativas, texto y link a la página correspondiente.
- **No incluye** precios, plazos de entrega, rangos de temperatura ni certificaciones específicas, porque el sitio no los publica. El bot deriva esas consultas a un experto.
- **Antes de producción:** OCASA (Mariano) debe validar los textos y sumar las consultas frecuentes reales, incluidos los ejemplos B2C que quedó en compartir.

## 1. Cargar la knowledge

1. En Genesys Cloud: Admin › Integrations › OAuth › crear un cliente **Client Credentials** con un rol que tenga:
   `knowledge:knowledgebase:add`, `knowledge:category:add`, `knowledge:document:add`, `knowledge:document:edit`, `knowledge:documentVersion:add`.
2. Desde la carpeta `kb`:

   ```powershell
   python cargar_kb.py --dry-run
   ```

   ```powershell
   $env:GENESYS_CLIENT_ID = "<client id>"; $env:GENESYS_CLIENT_SECRET = "<client secret>"; python cargar_kb.py
   ```

3. El script crea las dos bases, las categorías y los artículos, los publica y guarda los IDs en `kb/resultado-carga.json`.
4. Revisar en Admin › Knowledge › Workbench que los artículos aparezcan publicados.

El script no es idempotente: si se corre dos veces, crea bases duplicadas. Para volver a cargar, borrar antes las bases desde el Workbench.

## 2. Idioma del bot

El código de idioma de la knowledge base tiene que coincidir con el de los idiomas que soporta el bot. Por eso el Digital Bot Flow va con **es-US** y **en-US** (antes figuraba es-AR). Si se prefiere otra variante de español, cambiar `language` en el JSON antes de cargar.

## 3. Conectar la knowledge al Digital Bot Flow

En Architect, en `LS_Bot_Bienvenida`:

1. **Bot Flow Settings › Knowledge:** asociar *OCASA Life Sciences - ES* al idioma es-US y *OCASA Life Sciences - EN* a en-US.
2. **Agregar un camino de pregunta libre** (ver N6 en [01-diseno-bot.md](01-diseno-bot.md)): una acción *Ask for Intent* que, si no detecta una intención del bot, busca en la knowledge y responde con el artículo más relevante.
3. Configurar en los settings de knowledge el umbral de confianza y el mensaje cuando no encuentra respuesta. Este último ofrece hablar con un experto (N4).

Los nombres exactos de las opciones dependen de la versión de Architect. Validarlos en la org demo antes de la demo.

## 4. Preguntas para probar en la demo

| Pregunta | Artículo esperado |
|---|---|
| ¿Hacen despacho de aduana para un estudio clínico? | Importación, despacho aduanero e Importer of Record |
| ¿Tienen presencia en México? | ¿En qué países opera OCASA Life Sciences? |
| ¿Trabajan con terapias CAR-T? | Terapias celulares y génicas |
| ¿Cuántos depósitos GxP tienen? | OCASA Life Sciences en números |
| ¿Dónde está mi paquete? | ¿Cómo sigo mi envío? (sale por B2C) |
| Do you offer direct-to-patient shipments? | Direct-to-patient shipments and home healthcare |
| How much does it cost? | How do I request a quote or talk to an expert? |

## 5. A validar

- **Consumo:** cómo se factura el uso de Ask for Intent y de la búsqueda en la knowledge dentro del bot, frente al bot de solo botones. Esto entra en los valores de tokens que Fabián tiene que compartir.
- **Messenger:** si además se activa Knowledge en el Messenger, el visitante puede buscar artículos desde la pantalla de inicio sin abrir el bot. Hoy la recomendación es dejar la pantalla de inicio desactivada y usar la knowledge solo desde el bot.
