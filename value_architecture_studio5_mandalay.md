# Arquitectura de Valor: Studio 5 Carpintería Fontibón & Centro Veterinario Mandalay

> [!IMPORTANT]
> Este blueprint convierte el diagnóstico técnico en **propuestas de negocio orientadas a ingresos (COP)**, diseñadas para que un *solo founder* entregue alto valor percibido con bajo costo operativo, cierres rápidos y retención mensual recurrente (MRR).

---

## Caso 1: Studio 5 Carpintería Fontibón

**Perfil:** Taller/fábrica de mobiliario a medida (cocinas integrales, clósets, vestieres, puertas, centros de entretenimiento, escritorios).  
**Ubicación:** Cra. 102 # 16F-66, Fontibón | **Tel/WA:** `320 820 4258`  
**Horario actual:** Lun–Jue 7:30 a.m.–6:00 p.m. · Vie 7:30 a.m.–4:00 p.m. · Sáb 7:30 a.m.–12:00 p.m. · Dom cerrado.

### 1. Diagnóstico de Fugas de Dinero (El "Dolor Cuantificable")

1. **Fuga de fin de semana (la más cara):** Cierran el viernes a las 4:00 p.m. y todo el sábado tarde/domingo, que es exactamente cuando las familias en Bogotá buscan cocinas y clósets en Google. Sin web ni cotizador 24/7, esos clientes terminan en competidores con web o en Homecenter/Tugo.
2. **Desgaste cotizando "curiosos" sin presupuesto:** Un carpintero pierde entre 5 y 10 horas semanales yendo a tomar medidas o haciendo presupuestos en papel/Excel para personas que solo preguntan *"¿cuánto vale un clóset?"* sin tener idea del rango real de precios.
3. **Techo de confianza por reputación digital baja (~3.7 ★ y sin portafolio):** En proyectos de **\$3M a \$10M COP**, el cliente necesita ver acabados reales antes de dar un anticipo del 50%. Sin web ni galería estructurada, compiten solo por precio.

| Indicador estimado (Bogotá) | Situación actual | Pérdida mensual estimada |
| :--- | :--- | :--- |
| Proyectos perdidos fuera de horario / sin web | 1 a 2 proyectos/mes (ej. 1 clóset + 1 mueble TV) | **\$4.000.000 – \$8.000.000 COP** en ventas no captadas |
| Tiempo perdido en cotizaciones no calificadas | ~6 h/semana del maestro/administrador | **~24 h/mes** improductivas |
| Clientes que desconfían por falta de web/reseñas | Tasa de cierre baja en clientes fríos | Margen comprimido por tener que bajar precios |

### 2. Ecuación de Valor (Propuesta de Transformación)

- **Resultado soñado:** Recibir cada lunes por la mañana en WhatsApp clientes **ya perfilados** (con medidas aproximadas, estilo de acabado elegido y rango de presupuesto aceptado), listos para agendar visita técnica de cierre.
- **Certeza percibida:** Demostración funcional en vivo con el nombre de Studio 5 antes de firmar.
- **Tiempo al primer valor:** 10 a 14 días calendario desde el inicio.
- **Esfuerzo requerido del dueño:** Cero técnico. Solo enviar 15–20 fotos de trabajos ya hechos por WhatsApp y validar su tabla base de precios por metro lineal/cuadrado.

### 3. Arquitectura de la Solución

```mermaid
flowchart LR
    A["Cliente busca en Google / Maps (24/7)"] --> B["Web Studio 5 + Portafolio por categoría"]
    B --> C["Modelador / Configurador Web Interactivo"]
    C --> D["Elige tipo: Cocina / Clóset / Centro TV<br/>Medidas + Acabado + Herrajes"]
    D --> E["Ve vista previa 2D/3D + Rango estimado en COP"]
    E --> F["Botón 'Agendar Medición' -> Ficha técnica estructurada a WhatsApp"]
    F --> G["Seguimiento post-entrega -> Link automático de reseña 5★ en Google"]
```

**Componentes clave:**
1. **Web comercial enfocada en SEO local** (*"cocinas integrales Fontibón"*, *"clósets a medida Bogotá occidente"*).
2. **Modelador / Configurador Web Interactivo (diferenciador estrella):**
   - Selector de producto (Cocina integral, Clóset/Vestier, Mueble TV/Biblioteca, Puerta).
   - Sliders de dimensiones (ancho, alto, fondo) con **previsualización visual/3D interactiva** en tiempo real (Three.js / SVG paramétrico ligero que corre fluido en celular).
   - Selector de gama de materiales (Melamina estándar, RH antihumedad, Poliuretano / Herraje cierre lento).
   - Cálculo instantáneo de **rango estimado** (ej. *"Entre \$2.8M y \$3.4M COP — sujeto a verificación en sitio"*) para filtrar curiosos.
   - Envío de ficha completa al WhatsApp `320 820 4258` con un clic.
3. **Motor de Reputación Local:** Flujo simple para que al entregar cada mueble se envíe un mensaje de WhatsApp pidiendo reseña en Google Maps (subir de 3.7 ★ a 4.5+ ★ en 60–90 días).

### 4. Escalera de Precios y ROI (COP)

| Tier | Nombre de la Oferta | Alcance | Inversión (COP) | Mantenimiento (MRR) |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1 (Entrada)** | **Vitrina Digital + Filtro WhatsApp** | Landing profesional + portafolio clasificado + formulario calificador de medidas + optimización Google Maps | **\$1.200.000** | \$120.000 / mes *(opcional)* |
| **Tier 2 (Recomendada)** | **Sistema Configurador 24/7 (Modelado Web)** | Todo lo del Tier 1 + **Configurador/Modelador interactivo** de cocinas/clósets con estimador de rango COP + envío de ficha a WhatsApp + flujo de reseñas Google | **\$2.600.000** | **\$220.000 / mes** *(hosting, ajuste de precios de madera/insumos, nuevas fotos y soporte)* |
| **Tier 3 (Escala)** | **Suite Comercial + Gestión de Obras** | Todo lo del Tier 2 + micro-panel de estado de pedidos (Diseño → Corte → Armado → Instalación) con avisos automáticos al cliente y generación de cotizaciones PDF | **\$4.500.000** | **\$380.000 / mes** |

> [!TIP]
> **Argumento de ROI irrefutable:** Una sola cocina integral o vestier cerrado en Fontibón/Modelia/Hayuelos deja una utilidad neta de **\$1.5M a \$3.0M COP**. Con **un único proyecto adicional** cerrado gracias al configurador en fin de semana, la opción recomendada se paga por completo.

### 5. Estrategia "Caballo de Troya" (Demo Previa al Contacto)

Antes de escribir o visitar el taller, construye una **mini-demo viva de 1 pantalla** (toma ~2 horas):
- URL temporal con el logo/nombre *"Studio 5 Carpintería — Cotizador Interactivo de Clósets"*.
- 3 sliders (Ancho, Alto, Puertas) + 3 acabados de madera que cambian el modelo visual en vivo y muestran un rango de precio + botón que arma el mensaje de WhatsApp.
- **Efecto en la reunión:** No vendes "una página web"; les entregas el celular con su propio cotizador funcionando. Nadie en Fontibón tiene eso.

---

## Caso 2: Centro Veterinario Mandalay

**Perfil:** Clínica veterinaria integral "todo en uno": consulta, cirugías, vacunación, profilaxis dental, laboratorio, radiología, hospitalización, droguería/concentrados, peluquería canina, guardería, domicilio/ambulancia y **certificados de viaje**.  
**Ubicación:** Cra. 78 # 4-06, Mandalay (Kennedy) | **Tel/WA:** `315 332 6818` / `(601) 759 1035`

### 1. Diagnóstico de Fugas de Dinero (El "Dolor Cuantificable")

A diferencia de una carpintería (ventas puntuales de alto ticket), una veterinaria es un **negocio de recurrencia y valor de vida del cliente (LTV)**. Sus 3 fugas críticas hoy son:

1. **Clientes que no regresan por simple olvido (la mayor mina de oro dormida):** El dueño de una mascota olvida la fecha exacta de la vacuna anual, la desparasitación trimestral o el baño mensual. Como el centro no tiene recordatorios automáticos por WhatsApp, ese cliente termina yendo a la veterinaria que le quede de paso.
2. **Invisibilidad en servicios de alto margen buscados en Google:** Tienen **radiología, profilaxis dental, cirugías, ambulancia y certificados de viaje internacional/nacional**. Quien necesita un certificado de viaje o urgencia en Kennedy busca en Google — y hoy Centro Veterinario Mandalay **no existe en web**.
3. **Cuello de botella en recepción (WhatsApp + teléfono):** Responder precios de baño, confirmar horarios de peluquería, coordinar domicilios de concentrado y enviar resultados de laboratorio manualmente consume horas de personal todos los días y genera inasistencias (*no-shows*).

| Motor de recurrencia | Frecuencia natural | Ticket promedio Bogotá | Si se pierden solo 15 clientes/mes por olvido |
| :--- | :--- | :--- | :--- |
| Peluquería canina / baño | Cada 30 días | \$45.000 – \$75.000 COP | \$900.000 COP/mes |
| Vacunación / desparasitación | Trimestral / anual | \$50.000 – \$120.000 COP | \$1.200.000 COP/mes |
| Recompra de concentrado / droguería | Cada 30–45 días | \$80.000 – \$180.000 COP | \$1.800.000 COP/mes |
| Certificados de viaje / profilaxis / lab | Bajo demanda (Google) | \$120.000 – \$350.000 COP | \$1.500.000+ COP/mes |
| **Total fuga conservadora** | — | — | **\$5.400.000+ COP / mes** |

### 2. Ecuación de Valor (Propuesta de Transformación)

- **Resultado soñado:** Llenar automáticamente los huecos de peluquería y consulta entre semana trayendo de vuelta a los clientes que **ya confían en la clínica**, mientras captan búsquedas de alto margen en Google (certificados de viaje, radiología, cirugías, domicilios) en Mandalay, Castilla y Kennedy.
- **Certeza percibida:** Se prueba inicialmente con su base actual de los últimos 50–100 clientes de peluquería/vacunación.
- **Tiempo al primer valor:** 7 a 12 días para lanzar web + agenda; primeros retornos de recordatorios en la primera semana de operación.
- **Esfuerzo requerido del dueño:** Mínimo. Al finalizar una cita, la recepcionista solo llena un formulario de 20 segundos (Nombre dueño, WhatsApp, Nombre mascota, Servicio, Próxima fecha) y el sistema automatiza todo lo demás.

### 3. Arquitectura de la Solución

```mermaid
flowchart TD
    A["Búsqueda Google (Mandalay/Kennedy)<br/>Urgencias · Certificados de viaje · Peluquería"] --> B["Web Clínica Centro Veterinario Mandalay"]
    B --> C["Agenda Online por Servicio<br/>(Consulta / Peluquería / Certificado / Domicilio)"]
    C --> D["Confirmación + Recordatorio 24 h antes por WhatsApp<br/>(Reduce inasistencias)"]
    D --> E["Atención en Clínica -> Registro rápido (20 seg)"]
    E --> F["Motor Automático de Retención WhatsApp"]
    F --> G["Día +28: Recordatorio Baño / Concentrado"]
    F --> H["Día +85: Recordatorio Desparasitación"]
    F --> I["Día +350: Recordatorio Refuerzo Vacuna"]
```

**Componentes clave:**
1. **Web Clínica Orientada a Conversión y SEO Local:** Páginas/secciones dedicadas a sus servicios de mayor margen: **Certificados de Viaje**, **Laboratorio y Radiología**, **Peluquería y Guardería**, **Cirugía y Hospitalización**, y botón flotante de **Urgencias / Ambulancia**.
2. **Sistema de Agenda y Confirmación Automática:** Permite reservar peluquería canina (por tamaño/raza), consulta general o domicilio sin llamadas eternas, y envía confirmación automática por WhatsApp 24 horas antes.
3. **Motor de Retención Automática (el verdadero generador de dinero):** Base de datos ligera (Airtable / Supabase + n8n / WhatsApp Cloud API) que dispara mensajes personalizados con el nombre de la mascota (*"Hola María, ya casi cumple 30 días desde el último baño de Rocky en Centro Veterinario Mandalay. ¿Te separamos turno para este sábado?"*).
4. **Extras de alto impacto:** Envío automático de resultados de laboratorio en PDF al WhatsApp del dueño + enlace de pedido recurrente de concentrado a domicilio.

### 4. Escalera de Precios y ROI (COP)

| Tier | Nombre de la Oferta | Alcance | Inversión (COP) | Mantenimiento (MRR) |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1 (Entrada)** | **Web Clínica + SEO Certificados y Urgencias** | Sitio web completo con sus 10 servicios, SEO local Kennedy/Mandalay, optimización Google Business y botones directos por servicio a WhatsApp | **\$1.300.000** | \$120.000 / mes *(opcional)* |
| **Tier 2 (Recomendada)** | **Sistema Agenda + Retención Automática WhatsApp** | Todo lo del Tier 1 + **Agenda online** (peluquería/consulta/domicilio) + **Motor automático de recordatorios** (vacunas, desparasitación, baño y confirmaciones 24 h) | **\$2.400.000** | **\$280.000 / mes** *(automatizaciones, servidor/API mensajes, soporte y reportes mensuales)* |
| **Tier 3 (Escala)** | **Clínica Digital + Recompra de Concentrados** | Todo lo del Tier 2 + catálogo de droguería/concentrados con pedido a domicilio por WhatsApp + portal de entrega de exámenes de laboratorio + recordatorios de recompra de alimento | **\$3.900.000** | **\$420.000 / mes** |

> [!TIP]
> **Argumento de ROI irrefutable:** Si el motor de recordatorios solo recupera **6 baños o vacunas adicionales por mes**, ya cubre por completo el mantenimiento mensual (\$280.000 COP). Y con **8 certificados de viaje o 15 clientes reactivados**, recuperan toda la implementación inicial en menos de 60 días.

### 5. Estrategia "Caballo de Troya" (Demo Previa al Contacto)

Antes de acercarte a la clínica (Cra. 78 # 4-06), prepara una **demo interactiva de 2 minutos**:
1. Una landing mock limpia con el nombre **Centro Veterinario Mandalay**, destacando el botón *"Solicitar Certificado de Viaje"* y *"Agendar Peluquería"*.
2. Un **flujo vivo de WhatsApp** (en tu propio teléfono o demostrador web) que muestre exactamente cómo le llega al dueño de "Max" el recordatorio automático de vacuna y peluquería con botón de confirmación.

---

## Matriz Comparativa de Prioridad para el Solo Founder

| Criterio | Studio 5 Carpintería Fontibón | Centro Veterinario Mandalay |
| :--- | :--- | :--- |
| **Ángulo ganador** | **Modelado web / Configurador 3D-2D** (impacto visual "wow") | **Automatización de retención WhatsApp** (ingresos recurrentes medibles) |
| **Facilidad de cierre inicial** | Alta si llevas demo visual en celular | Muy alta (negocio establecido, dolor diario en recepción) |
| **Potencial de MRR (mensualidad)** | Medio (\$220k–\$380k COP/mes) | **Alto y muy pegajoso** (\$280k–\$420k COP/mes — no cancelan un sistema que trae clientes cada semana) |
| **Replicabilidad del producto** | **Altísima:** el mismo configurador lo revendes a otras 20 carpinterías/vidrierías en Fontibón y Bogotá | **Altísima:** el mismo motor de agenda + recordatorios lo revendes a otras 30 veterinarias y odontologías en Kennedy |
| **Recomendación de orden** | Ideal como **caso de portafolio visual estrella** | Ideal como **primer cliente de MRR estable** |

---

## Garantía (Reducción de Riesgo) y Manejo de Objeciones

### Garantía sugerida para ambos (Risk Reversal)
> *"No te pido que confíes a ciegas: primero te muestro el prototipo funcionando con los datos de tu negocio. Si decidimos arrancar, trabajamos **50% al iniciar y 50% solo cuando quede publicado, probado y funcionando en tu WhatsApp**. Además, incluimos 30 días de ajustes sin costo."*

### Respuestas rápidas a objeciones típicas en Bogotá

| Objeción del dueño | Respuesta de Arquitecto de Valor |
| :--- | :--- |
| *"Yo ya manejo todo por WhatsApp y me funciona."* | *"Perfecto, no vamos a quitar WhatsApp — la idea es potenciarlo. Hoy tú respondes manualmente las mismas preguntas y pierdes gente el fin de semana o clientes que olvidan volver. Esto hace que WhatsApp te traiga clientes ya filtrados y traiga de vuelta a los anteriores sin que tú muevas un dedo."* |
| *"Está muy caro para este mes."* | *"Entiendo totalmente el flujo de caja. Por eso tenemos la opción de entrada (Tier 1) o podemos dividirlo en 2 cuotas quincenales. Fíjate en el número: con [1 mueble cerrado / 6 baños recuperados al mes] el sistema se paga solo; lo caro de verdad es seguir perdiendo esos clientes cada mes."* |
| *"No tengo tiempo de manejar páginas ni sistemas complicados."* | *"Por eso lo diseñamos para que tú no tengas que administrar nada. Tú solo sigues atendiendo tu WhatsApp y tu negocio; nosotros nos encargamos del mantenimiento, cambios de precios y soporte."* |
| *"Déjame pensarlo / consultarlo con mi socio."* | *"Claro que sí. Para que no tengan que imaginárselo, te dejo el enlace de la muestra funcionando en tu WhatsApp para que lo vean hoy en la noche, y paso/te escribo el jueves a las 10 a.m. para resolver dudas. ¿Te parece?"* |
