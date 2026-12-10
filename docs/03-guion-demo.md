# OCASA Life Sciences – Guion de la demo

**Audiencia:** Mariano Caballero, Micaela Paz (OCASA) · posible presentación interna al CEO
**Presentan:** Jonatan Cabrillana (demo) · Fabián Anderle (contexto comercial)
**Duración:** 30 minutos (20 de demo + 10 de preguntas y próximos pasos)

---

## Antes de la demo (checklist)

- [ ] Bot `LS_Bot_Bienvenida` e Inbound Message Flow publicados en la org demo.
- [ ] Action maps activos con tiempos cortos (8–10 s).
- [ ] Maqueta servida en una URL incluida en *allowed domains* del deployment.
- [ ] Navegador en **ventana de incógnito** (cada vuelta empieza como visitante nuevo; cerrar y abrir otra para repetir).
- [ ] Segunda pestaña con Genesys Cloud abierta en: Performance > Interactions y Journey (Live Now / Customer Journey).
- [ ] Plan B: video grabado de la demo completa, por si falla la conexión.

---

## Recorrido

### 1. Contexto (2 min) – Fabián
- Recordar la necesidad: reemplazar el formulario de contacto por una experiencia que guíe, informe y capture oportunidades B2B, filtrando las consultas B2C.
- Aclarar: la maqueta **simula** la nueva web (Das Nice); el diseño final lo define la agencia. Todo lo que se ve se integra con un snippet de código.
- Todo esto usa el licenciamiento actual de Genesys Cloud (Web Messaging + Predictive Engagement).

### 2. Llegada a la web y navegación (3 min)
1. Abrir **Inicio**. Mostrar el link "Sigue tu envío" arriba: primera barrera para el B2C.
2. Ir a **Soluciones** y luego a **Clinical Logistics Services**.
3. Quedarse en la página. A los ~10 s aparece la **oferta proactiva** ("¿Estás planificando la logística de un estudio clínico?").
   - *Mensaje clave:* el visitante no tuvo que buscar un formulario; la web detectó interés y ofreció ayuda en el momento justo.

### 3. Conversación B2B con captura de oportunidad (6 min)
1. Aceptar la oferta. El bot saluda **mencionando Clinical Logistics Services** (sabe desde qué página viene).
2. Elegir "Represento a una empresa de salud o farmacéutica" → "Hablar con un experto".
3. Completar: mensaje breve (p. ej. "envío de kits a 12 centros") · Colombia · empresa ficticia ("Laboratorio Demo SA") · nombre, email y teléfono de prueba.
   - *Mostrar:* son los mismos campos que el formulario de Contacto actual, pero conversando.
4. Confirmar el resumen y mostrar el mensaje de cierre.
5. Pasar a la pestaña de Genesys Cloud: mostrar la interacción y los **datos capturados** (participant data) y el recorrido del visitante en Journey (páginas vistas, oferta, outcome logrado).
   - *Mensaje clave:* cada conversación es una oportunidad comercial estructurada, no un email suelto.

### 4. Inglés (2 min)
1. Nueva ventana de incógnito, cambiar a **EN** arriba a la derecha.
2. Abrir el asistente desde "Talk to an expert": la conversación arranca en inglés.
   - *Mensaje clave:* público regional e internacional; portugués se suma en la siguiente etapa.

### 5. Segmentación B2C (3 min)
1. Nueva ventana, abrir el chat y elegir "Quiero consultar por un envío o paquete personal".
2. El bot deriva a "Sigue tu envío" (tracking.ocasa.com) y cierra.
3. Explicar las tres barreras: link visible, acciones proactivas solo en páginas B2B, y la primera pregunta del bot.
   - *Mensaje clave:* el canal queda reservado para el público objetivo y se controla el consumo.

### 6. Fase 2 – hacia dónde puede evolucionar (2 min)
Sin demo, solo contar:
- **Agente virtual con IA:** entiende lenguaje natural y responde con la información de la web.
- **Derivación a especialistas humanos** para consultas urgentes o complejas.
- **Intent Miner y analítica:** qué preguntan los visitantes y qué tan bien responde el bot.
- **Integraciones:** registro automático de leads (Freshdesk/CRM), WhatsApp, otros canales.

### 7. Próximos pasos (2 min) – Fabián
- OCASA: URL de la nueva web, ejemplos históricos de consultas B2C, contacto con Das Nice.
- Interaxa: costos y modalidad de consumo de tokens, propuesta técnica y económica.
- Validar alcance de Fase 1 con fecha objetivo **15/01/2027**.

---

## Preguntas probables y respuestas cortas

| Pregunta | Respuesta |
|---|---|
| ¿Esto cambia el diseño de nuestra web? | No. Es un snippet; el Messenger se adapta a los colores de la marca y la agencia decide dónde ubicar los botones. |
| ¿Qué pasa con los datos del lead? | Quedan en Genesys Cloud y se pueden enviar a Freshdesk, a un CRM o por email. Se define en el alcance. |
| ¿Cuánto cuesta? | Messenger y Predictive están incluidos en la licencia actual; el bot consume tokens. Les compartimos los valores y una estimación según el tráfico. |
| ¿Llegamos al 15 de enero? | La Fase 1 es acotada (árbol simple, ES/EN, sin agentes). Depende de tener los textos y el acceso a la web a tiempo, considerando las fiestas. |
| ¿Y si el visitante escribe en vez de tocar botones? | En Fase 1 el bot lo guía de vuelta a las opciones. En Fase 2, con IA, entiende texto libre. |
