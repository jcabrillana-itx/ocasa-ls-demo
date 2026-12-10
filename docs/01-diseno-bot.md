# OCASA Life Sciences – Diseño del bot de demo (Fase 1)

**Canal:** Web Messaging (Messenger) · **Tipo:** bot tradicional (árbol con botones / quick replies) · **Idiomas:** ES y EN (PT en una etapa posterior) · **Sin derivación a agentes en Fase 1**

Referencia: minuta del 2/12/2026 (Fabián Anderle).

---

## 1. Arquitectura en Genesys Cloud

```
Messenger Deployment "OCASA LS – Demo"
   └─ Inbound Message Flow "LS_Web_Inbound"
        ├─ Get Participant Data: ls_idioma, ls_pagina, ls_servicio, ls_origen   (los manda la web con Database.set)
        ├─ Set Language: ls_idioma (es-US / en-US, igual que las knowledge bases)
        ├─ Call Digital Bot Flow "LS_Bot_Bienvenida"
        └─ Según Exit Reason del bot:
             ├─ "lead_capturado"  → Data Action (registro del lead) → mensaje de cierre → Disconnect
             ├─ "b2c"            → mensaje con link a Logística General → Disconnect
             └─ error / timeout  → mensaje genérico → Disconnect
```

- **Digital Bot Flow** con dos idiomas soportados (es-US, en-US), cada uno con su knowledge base asociada (ver [04-knowledge.md](04-knowledge.md)). Los textos se cargan en ambos idiomas dentro del mismo flujo.
- **Variables que llegan desde la web** (custom attributes de mensajería, ver `assets/site.js`):

| Atributo | Valores | Uso en el bot |
|---|---|---|
| `ls_idioma` | `es` / `en` | Idioma inicial de la conversación |
| `ls_pagina` | `home`, `solutions`, `clinical`, `gxp`, `patient`, `medtech`, `contact` | Personalizar la bienvenida y presetear el servicio |
| `ls_servicio` | Nombre de la línea de servicio si viene de una página de servicio | Presetear `LS_Servicio` |
| `ls_origen` | `web_life_sciences` | Reporte / segmentación |

---

## 2. Árbol de conversación

### N0 – Bienvenida contextual

Saludo según `ls_pagina`:

| Página | ES | EN |
|---|---|---|
| home / solutions | ¡Hola! Soy el asistente de OCASA Life Sciences. Te ayudo a encontrar la solución logística para tu producto. | Hi! I'm the OCASA Life Sciences assistant. I'll help you find the right logistics solution for your product. |
| clinical / gxp / patient / medtech | ¡Hola! Veo que te interesa {ls_servicio}. ¿Te ayudo a contactar a un experto? | Hi! I see you're interested in {ls_servicio}. Can I connect you with an expert? |
| contact | ¡Hola! Vamos a tomar tu consulta en pocos pasos. | Hi! Let's take your request in a few steps. |

### N1 – Segmentación B2B / B2C (primera pregunta, siempre)

> **ES:** Para orientarte mejor, ¿cuál de estas opciones te describe?
> **EN:** To guide you better, which of these best describes you?

| Botón ES | Botón EN | Destino |
|---|---|---|
| Represento a una empresa de salud o farmacéutica | I represent a healthcare or pharma company | N2 |
| Quiero consultar por un envío o paquete personal | I have a question about a personal parcel | B2C |
| Otra consulta | Something else | N1b |

**N1b – Otra consulta:** "¿Tu consulta es sobre servicios logísticos para empresas?" Sí → N2 · No → B2C.

**B2C (salida):**
> **ES:** Este canal es exclusivo para clientes corporativos de OCASA Life Sciences. Para seguir tu envío ingresá a https://tracking.ocasa.com/TrackingClient
> **EN:** This channel is for OCASA Life Sciences corporate customers only. To track your shipment go to https://tracking.ocasa.com/TrackingClient
> *(Pendiente OCASA: canal para reclamos B2C de Logística General.)*
> → Exit reason `b2c`.

### N2 – Menú B2B

> **ES:** ¡Genial! ¿En qué te puedo ayudar?
> **EN:** Great! How can I help you?

| Botón ES | Botón EN | Destino |
|---|---|---|
| Conocer soluciones | Explore solutions | N3 |
| Hablar con un experto / cotizar | Talk to an expert / get a quote | N4 |
| Ya soy cliente | I'm already a customer | N5 |
| Tengo otra pregunta | I have another question | N6 |

Si `ls_pagina = contact` se puede saltar directo a N4.

### N3 – Información de soluciones (redirección a contenido)

Botones con las 4 líneas del sitio actual. Cada respuesta resume la línea y deja el link a su página.

| Botón | Respuesta (resumen) | Link (sitio actual) |
|---|---|---|
| Clinical Logistics Services | Muestras biológicas, biorepositorio, kits de laboratorio, IoR y despacho aduanero. | /life-sciences/es/servicios-clinica-logistica |
| Clinical Supplies Depot Solutions (GxP) | Almacenamiento y gestión de suministros clínicos, IMP, comparadores, QP. | /life-sciences/es/soluciones-suministro-clinico-deposito |
| Patient Care | Cell & Gene, DTP/DFP, home healthcare, traslado de pacientes. | /life-sciences/es/atencion-al-paciente |
| Medtech / Pharma Services | Almacenamiento con temperatura controlada, pick & pack, distribución local e internacional. | /life-sciences/es/servicios-farmaceuticos-medtech |

Luego: "¿Querés que un experto te contacte por este servicio?" Sí → N4 (servicio preseteado) / No → N2.
En la maqueta los links apuntan a `clinical-logistics.html`, `gxp-depot.html`, `patient-care.html` y `medtech-pharma.html`.

### N4 – Captura de oportunidad (reemplaza el formulario de Contacto)

Mismos campos que el formulario actual de /contacto, más dos de calificación opcionales. Cada uno guarda una variable de participante `LS_*`:

| # | Pregunta ES | Pregunta EN | Tipo de slot | Variable |
|---|---|---|---|---|
| 1 | ¿Qué servicio te interesa? | Which service are you interested in? | Lista: las 4 líneas + Otros (se omite si viene preseteado) | `LS_Servicio` |
| 2 | Contanos brevemente qué necesitás | Briefly tell us what you need | Texto libre | `LS_Mensaje` |
| 3 | ¿En qué país? | Which country? | Texto libre o lista (AR, BR, CL, CO, MX, PE, USA, Europa, Otro) | `LS_Pais` |
| 4 | ¿Nombre de tu empresa? | Company name? | Texto libre | `LS_Empresa` |
| 5 | ¿Tu nombre y apellido? | Your full name? | Texto libre | `LS_Nombre` |
| 6 | ¿Email corporativo? | Business email? | Email (built-in) | `LS_Email` |
| 7 | ¿Teléfono? | Phone? | Teléfono | `LS_Telefono` |
| 8 *(opc.)* | ¿Requiere temperatura controlada? | Temperature control required? | Lista: 2–8 °C · 15–25 °C · Congelado · No | `LS_Temperatura` |

**Confirmación (Ask for Yes/No):**
> **ES:** Te resumo: {Servicio} en {País} para {Empresa}. ¿Es correcto?
> Sí → cierre · No → volver a N4 #1

**Cierre:**
> **ES:** ¡Gracias, {Nombre}! Uno de nuestros expertos se va a contactar con vos en {Email}.
> **EN:** Thank you, {Name}! One of our experts will contact you at {Email}.
> → Exit reason `lead_capturado`.

**Validación de email corporativo (opcional):** si el dominio es gmail/hotmail/yahoo/outlook, preguntar una vez "¿Tenés un email de la empresa?"; si no, aceptar y marcar `LS_EmailPersonal = true`.

### N5 – Ya soy cliente

> **ES:** Para consultas sobre operaciones en curso, escribinos a tu ejecutivo de cuenta o a [canal de soporte LS – a definir por OCASA].
> → Volver a N2 o terminar.

---

### N6 – Pregunta libre con knowledge

> **ES:** Escribí tu pregunta y te respondo con la información de OCASA Life Sciences.
> **EN:** Type your question and I'll answer with OCASA Life Sciences information.

- Acción **Ask for Intent** con la knowledge del idioma activa (ver [04-knowledge.md](04-knowledge.md)).
- Si encuentra un artículo, lo muestra y pregunta: "¿Te sirvió? / Did this help?"
  - Sí → "¿Algo más?" (botones: Otra pregunta → N6 · Hablar con un experto → N4 · Terminar)
  - No → ofrecer N4 (hablar con un experto).
- Si no encuentra respuesta → "No tengo esa información, pero un experto te puede ayudar" → N4.
- Si el artículo es de la categoría *Envíos personales* (B2C), cerrar con exit reason `b2c`.

También se puede usar N6 como destino de "Otra consulta" en N1, en lugar de N1b: si el visitante pregunta por su paquete, la knowledge le responde con el link de seguimiento sin seguir el árbol.

## 3. Registro del lead (sin agentes en Fase 1)

Opciones para la demo, de menor a mayor esfuerzo:

1. **Solo participant data + reporte** – el lead queda en la interacción (Performance > Interactions). Suficiente para mostrar la captura en la demo.
2. **Ticket en Freshdesk** – reutilizar la integración/Data Action ya existente en OCASA para crear un ticket de tipo "Oportunidad comercial LS". *A validar con Mariano si quieren este circuito.*
3. **Email al equipo comercial** – vía Data Action contra un servicio de correo de OCASA.

Para la demo recomendamos la opción 1 y mencionar la 2 como próximo paso.

---

## 4. Manejo de errores y sesión

- **No match en botones:** repetir la pregunta 1 vez ("Elegí una de las opciones, por favor") y luego volver a N2.
- **Inactividad:** a configurar en el Messenger / bot (p. ej. cierre a los 10 min).
- **Idioma:** si el usuario cambia ES/EN en la web a mitad de la conversación, el cambio aplica a la próxima conversación (dejar aclarado en la demo).

## 5. Pendientes para pasar de demo a producción

- Textos finales y tono aprobados por OCASA / Das Nice.
- URL de la nueva web y dominio para el *allowlist* del deployment.
- Portugués.
- Definir dónde se registran los leads (Freshdesk, CRM o email).
- Validar consumo: cómo se contabilizan las sesiones del bot tradicional (tokens) y cuántas generan visitantes B2C antes de ser redirigidos.
