# PRD — Plataforma Web, Reservas y Motor de Retención WhatsApp

**Cliente:** Centro Veterinario Mandalay  
**Sede:** Carrera 78 # 4 - 06, Barrio Mandalay, Localidad de Kennedy, Bogotá D.C.  
**Versión:** 1.0 (Onboarding — Tier 2 Recomendado)  
**Fecha:** 2026-12-08  
**Responsable técnico:** Solo Founder / Proveedor de Desarrollo  

---

## 1. Resumen Ejecutivo y Problema a Resolver

**Centro Veterinario Mandalay** opera un portafolio integral de 10 servicios veterinarios y de bienestar animal (consultorio médico, cirugías, vacunación, profilaxis dental, laboratorio clínico, radiología, hospitalización, droguería/concentrados, peluquería canina, guardería, servicio a domicilio/ambulancia y certificados de viaje), pero actualmente carece de:

1. **Presencia web propia indexada en Google** para capturar búsquedas locales de alta intención en Kennedy, Mandalay, Castilla y Techo (especialmente **certificados de viaje**, **peluquería canina** y **urgencias/ambulancia**).
2. **Canal estructurado de reservas**, lo que sobrecarga la recepción con llamadas y mensajes repetitivos de precios/horarios.
3. **Sistema automático de recordatorios**, provocando la pérdida silenciosa de ingresos recurrentes (baños mensuales, desparasitaciones trimestrales, vacunas anuales y recompras de concentrado).

---

## 2. Objetivos de Negocio y KPIs (Primeros 90 Días)

| Objetivo | Indicador (KPI) | Meta 90 días |
| :--- | :--- | :--- |
| Captar demanda local en Google | Visitas orgánicas + clics a WhatsApp desde web/Google Maps | ≥ 120 clics/mes a reserva |
| Reducir fricción en recepción | % de reservas de peluquería y certificados recibidas con ficha completa | ≥ 50% de nuevas solicitudes |
| Reducir inasistencias (*no-shows*) | Tasa de confirmación automática 24 h antes | Reducir ausencias en ≥ 40% |
| Activar ingresos recurrentes | Citas reactivadas por recordatorios WhatsApp (baño/desparasitación/vacuna) | ≥ 15 citas recuperadas/mes (≥ \$1.0M COP/mes) |

---

## 3. Alcance del Producto

### 3.1 Incluido en Alcance (In-Scope — Tier 2)

1. **Sitio Web Clínico Responsive (Mobile-First) + SEO Local:**
   - Hero enfocado en conversión con accesos directos a **Urgencias/Ambulancia**, **Peluquería** y **Certificados de Viaje**.
   - Catálogo navegable de los 10 servicios reales con fichas descriptivas.
   - Optimización SEO local (*Schema.org VeterinaryCare*, metadatos para Mandalay/Kennedy/Castilla, integración y optimización del perfil Google Business).
   - Aviso de privacidad y autorización de tratamiento de datos (Ley 1581 de 2012 — Colombia).

2. **Módulo Reservador Inteligente (3 Flujos):**
   - **Peluquería Canina:** Selección de tamaño, pelaje, paquete, fecha/turno y recogida a domicilio con cálculo de tarifa estimada en COP.
   - **Certificados de Viaje (Nacional / Internacional):** Diagnóstico automático de días hasta el vuelo y checklist de requisitos (antirrábica, desparasitación, microchip ISO) con estimado inicial en COP.
   - **Consulta / Vacunación / Domicilio / Ambulancia:** Selección de motivo, modalidad (en clínica o domicilio), fecha/turno y notas.
   - Generación de registro estructurado en base de datos + redirección/envío al WhatsApp oficial de recepción (`315 332 6818`).

3. **Panel Rápido de Recepción (Registro en 20 segundos):**
   - Formulario web privado (protegido con clave/acceso) para que recepción o el veterinario registre al cierre de cada atención: *Nombre del cliente, WhatsApp, Nombre mascota, Especie, Servicio realizado, Próximas fechas sugeridas* (o carga inicial de una base en Excel/CSV de clientes existentes).

4. **Motor de Recordatorios Automáticos por WhatsApp:**
   - **Recordatorio T-24h:** Confirmación de cita agendada el día anterior.
   - **Recordatorio Día +28:** Invitación personalizada a siguiente baño / peluquería canina.
   - **Recordatorio Día +85:** Recordatorio de desparasitación trimestral.
   - **Recordatorio Día +350:** Alerta de refuerzo de vacuna anual + valoración preventiva.
   - Bitácora de envíos y estado (*Enviado / Confirmado / Reprogramado*) para control de la clínica.

### 3.2 Fuera de Alcance en esta Fase (Out-of-Scope — Posible Fase 2 / Tier 3)
- Historia clínica veterinaria electrónica completa (HC médica regulada con fórmulas, epicrisis e inventario farmacéutico).
- Facturación electrónica DIAN o pasarela POS contable (se puede enlazar botón de pago Wompi/Nequi como mejora futura).
- Catálogo e-commerce completo de droguería/concentrados con carrito de inventario en tiempo real (pertenece a Tier 3).
- Pauta paga en Google Ads / Meta Ads (el presupuesto publicitario corre por cuenta del cliente si decide activarlo).

---

## 4. Arquitectura Técnica Propuesta (Ligera, Estable y de Bajo Costo Operativo)

```mermaid
flowchart LR
    U["Dueño de Mascota<br/>(Celular / Google)"] --> W["Frontend Web<br/>(Astro / Next.js + Tailwind en Vercel/Cloudflare)"]
    W -->|"Nueva reserva"| API["Webhook / Backend<br/>(Supabase / n8n)"]
    R["Recepción Clínica<br/>(Form rápido 20s)"] --> API
    API --> DB["Base de Datos<br/>(Supabase PostgreSQL o Airtable)"]
    CRON["Scheduler Diario (8:30 a.m. COT)"] --> DB
    CRON -->|"Dispara plantillas aprobadas"| WA["WhatsApp Cloud API (Meta)<br/>o Evolution/BSP autorizado"]
    WA --> U
    U -->|"Confirma turno"| API
```

### Modelo de Datos Mínimo

| Tabla | Campos principales | Propósito |
| :--- | :--- | :--- |
| `clientes` | `id`, `nombre`, `whatsapp_e164`, `barrio`, `autorizo_habeas_data`, `created_at` | Directorio único sin duplicados |
| `mascotas` | `id`, `cliente_id`, `nombre`, `especie`, `tamano`, `notas` | Personalización de mensajes con el nombre real de la mascota |
| `reservas` | `id`, `mascota_id`, `tipo_servicio`, `fecha_hora`, `modalidad`, `estimado_cop`, `estado` | Control de citas entrantes desde web y confirmación T-24h |
| `recordatorios` | `id`, `mascota_id`, `tipo` (`t24h`/`bano_28d`/`desp_85d`/`vacuna_350d`), `fecha_envio`, `estado`, `respuesta_cliente` | Motor programado y medición mensual de citas recuperadas |

---

## 5. Requisitos No Funcionales y Cumplimiento (Colombia)

- **Rendimiento:** Tiempo de carga inicial < 2.0 s en red móvil 4G; puntaje Lighthouse Mobile ≥ 90 en Performance y SEO.
- **Accesibilidad:** Contraste WCAG AA, etiquetas semánticas, teclado y uso cómodo con una sola mano en pantallas de 360px+.
- **Seguridad y Privacidad (Ley 1581 de 2012 — Habeas Data):**
  - Casilla explícita de autorización de tratamiento de datos y recepción de recordatorios por WhatsApp en el formulario web y en el registro de recepción.
  - Mecanismo claro de baja inmediata (*"Responde SALIR para dejar de recibir recordatorios"*).
  - Conexión HTTPS obligatoria y acceso restringido al panel de recepción.
- **Anti-Spam WhatsApp:** Uso de plantillas claras, útiles y con horario de envío exclusivamente en franja diurna de Colombia (9:00 a.m. – 6:00 p.m. hora Bogotá).

---

## 6. Requisitos de Insumos del Cliente (Checklist de Kickoff)

Para cumplir el cronograma de 12 días calendario, **Centro Veterinario Mandalay** entregará en los primeros 3 días hábiles:

- [ ] Logo en buena calidad (o autorización para usar el isotipo clínico diseñado en el prototipo).
- [ ] Tabla oficial de tarifas base (peluquería por tamaño, domicilio, consulta y certificado de viaje).
- [ ] 8 a 12 fotografías reales de la clínica, equipo veterinario y peluquería (pueden tomarse con celular en buena luz).
- [ ] Número de WhatsApp Business donde operarán las citas y recordatorios + acceso a Google Business Profile (si existe).
- [ ] Opcional: Listado inicial (Excel/cuaderno digitalizado) de últimos 50–100 clientes con autorización para activar los primeros recordatorios.

---

## 7. Cronograma de Entrega (12 Días Calendario)

| Fase | Días | Entregables |
| :--- | :-: | :--- |
| **Fase 1 · Kickoff y Activos** | Días 1–2 | Reunión de levantamiento (30 min), recepción de tarifas/fotos, compra/configuración de dominio y hosting |
| **Fase 2 · Web Clínica + Reservador** | Días 3–6 | Landing de producción con los 10 servicios, SEO local Kennedy/Mandalay y reservador de 3 pestañas conectado a WhatsApp |
| **Fase 3 · Motor de Recordatorios** | Días 7–10 | Base de datos, panel rápido de recepción (20 seg), automatización de los 4 flujos de recordatorios y pruebas en vivo |
| **Fase 4 · QA, Capacitación y Go-Live** | Días 11–12 | Capacitación de 20 min a recepción, publicación en dominio final, prueba real con 5 pacientes y entrega de manual corto |

---

## 8. Criterios de Aceptación (Sign-Off)

El proyecto se considerará entregado a satisfacción cuando:
1. El sitio web cargue correctamente bajo el dominio propio con certificado SSL (HTTPS) en celular y computador.
2. Se ejecuten y verifiquen 3 pruebas de punta a punta (1 reserva de peluquería, 1 solicitud de certificado de viaje y 1 consulta/domicilio) llegando correctamente al WhatsApp de la clínica.
3. El panel rápido de recepción permita registrar una mascota en menos de 30 segundos y dispare correctamente un recordatorio de prueba por WhatsApp con el nombre de la mascota.
4. El equipo de recepción confirme comprensión básica del flujo en la sesión de entrega.
