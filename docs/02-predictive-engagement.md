# OCASA Life Sciences – Reglas de Predictive Engagement (demo)

Objetivo: que el asistente aparezca **de forma proactiva solo ante señales de interés B2B**, y que los visitantes B2C no disparen sesiones de bot (minimizar consumo).

---

## 1. Configuración base

1. **Messenger Configuration** (Admin > Message > Messenger Configurations):
   - Activar **Predictive Engagement / Journey tracking** y el seguimiento de páginas vistas.
   - Idiomas: Español y English (idioma por defecto: Español).
   - Launcher visible (para la demo); en producción se puede evaluar ocultarlo y abrir solo desde CTAs o acciones proactivas.
2. **Messenger Deployment**: asociar la configuración y el Inbound Message Flow `LS_Web_Inbound`.
   - En *allowed domains*, agregar el dominio donde se sirva la maqueta (ver README).
3. Pegar región y Deployment ID en `assets/genesys-config.js`.

## 2. Eventos que envía la maqueta

Además de los page views automáticos, la web envía eventos custom con `Journey.record`:

| Evento | Cuándo | Atributos |
|---|---|---|
| `ls_vio_contacto` | Carga de `contacto.html` | idioma, pagina |
| `ls_chat_cta` | Click en cualquier botón que abre el chat | origen_cta, idioma, pagina |
| `ls_b2c_link` | Click en "Sigue tu envío" (tracking.ocasa.com) | destino |

## 3. Segmentos

| Segmento | Condición | Uso |
|---|---|---|
| **LS – Interés B2B** | Visitó una página de servicio: URL que contiene `clinical-logistics`, `gxp-depot`, `patient-care` o `medtech-pharma` (en el sitio real: `servicios-clinica-logistica`, `soluciones-suministro-clinico-deposito`, `atencion-al-paciente`, `servicios-farmaceuticos-medtech`) | Habilita las acciones proactivas |
| **LS – Intención de contacto** | Evento `ls_vio_contacto` en la sesión | Acción proactiva más directa |
| **LS – Posible B2C** | Evento `ls_b2c_link`, o referrer / búsqueda con términos como "seguimiento", "paquete", "envío", "tracking" | **Excluir** de todas las acciones proactivas |
| **LS – Visitante en inglés** | Idioma del navegador EN (o atributo `idioma = en`) | Mensajes proactivos en inglés |

> En producción, sumar condiciones de geolocalización (países donde opera OCASA LS) y UTM de campañas B2B.

## 4. Outcome

| Outcome | Se logra cuando |
|---|---|
| **LS – Contacto comercial** | El visitante llega a `contacto.html` o inicia conversación desde un CTA (`ls_chat_cta`) |

Permite mostrar en la demo la probabilidad de conversión y, en Fase 2, disparar acciones cuando la probabilidad sube.

## 5. Action maps (Web Messaging offer)

| # | Nombre | Disparador | Segmentos | Mensaje proactivo ES / EN | Frecuencia |
|---|---|---|---|---|---|
| 1 | **LS – Ayuda en Clinical Logistics** | 20 s en `clinical-logistics` | Interés B2B, excluir Posible B2C | "¿Estás planificando la logística de un estudio clínico? Te conecto con un experto." / "Planning logistics for a clinical study? Let me connect you with an expert." | 1 vez por sesión |
| 2 | **LS – Ayuda en GxP / Patient Care / Medtech** | 20 s en `gxp-depot`, `patient-care` o `medtech-pharma` | Interés B2B, excluir Posible B2C | "¿Querés saber cómo podemos ayudarte con este servicio? Hablemos." / "Want to know how we can help with this service? Let's talk." | 1 vez por sesión |
| 3 | **LS – Navegación profunda** | 3 o más páginas vistas en la sesión | Interés B2B, excluir Posible B2C | "Veo que estás explorando nuestras soluciones. ¿Te ayudo a encontrar la indicada?" / "Looks like you're exploring our solutions. Can I help you find the right one?" | 1 vez por sesión |
| 4 | **LS – Contacto** | Evento `ls_vio_contacto` + 10 s | Intención de contacto | "¿Preferís contarnos tu consulta por chat? Es más rápido." / "Prefer to tell us by chat? It's faster." | 1 vez por sesión |

Reglas generales:
- Prioridad: 4 > 1 = 2 > 3.
- No mostrar una oferta si el visitante ya abrió el Messenger en la sesión.
- Para la demo, bajar los tiempos (p. ej. 8–10 s) para que se vea rápido; en producción ajustarlos con datos reales.

## 6. Cómo ayuda a reducir consumo B2C

- La primera pregunta del bot segmenta B2B/B2C y saca al B2C con un link, sin seguir el árbol.
- Las acciones proactivas solo se disparan en páginas B2B y excluyen el segmento "Posible B2C".
- El link "Sigue tu envío" está visible arriba de todo, para que el B2C salga antes de abrir el chat.
- *A validar:* si una conversación que termina en la primera pregunta igual cuenta como sesión de bot facturable. Si cuenta, evaluar resolver N1 en el Inbound Message Flow (antes de llamar al bot) o con un mensaje de bienvenida del Messenger.
