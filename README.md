Centro Veterinario Mandalay — Demo Interactiva & Documentación del Proyecto

Prototipo web interactivo, arquitectura de valor y documentación de ingeniería y negocio para Centro Veterinario Mandalay (Cra. 78 # 4-06, Barrio Mandalay, Kennedy — Bogotá D.C.).

Estructura del Repositorio

.
├── centro-veterinario-mandalay/
│   ├── index.html                           # Estructura principal (Landing, Reservador y Simulador WA)
│   ├── styles.css                           # Estilos base, modo vista móvil y burbujas WhatsApp
│   └── script.js                            # Lógica desacoplada (cotizador, filtros, simulador y ROI)
├── PRD.md                                   # Documento de Requisitos de Producto y alcance funcional
├── contrato_borrador.md                     # Borrador contractual de prestación de servicios
├── pipeline.md                              # Seguimiento comercial y estado de avance
├── prospect_pack_mandalay_studio5.md        # Paquete de prospección y guiones comerciales
├── scout_zone_bogota_occidente.md           # Análisis de mercado local (Bogotá Occidente)
├── value_architecture_studio5_mandalay.md   # Arquitectura de valor y retorno estimado
└── README.md                                # Índice general del repositorio


Componentes de la Demo Web (centro-veterinario-mandalay/)

Landing Clínica: Presentación de identidad, ubicación, accesos de urgencia/ambulancia y catálogo filtrable de los 10 servicios reales de la clínica.

Reservador Inteligente: Cotizador en vivo en COP con cálculo automático de tarifas, validación de requisitos para certificados de viaje (nacional e internacional / ICA) y generación de mensaje estructurado para WhatsApp.

Simulador de Recordatorios por WhatsApp: Flujo interactivo automatizado (24 h antes, día +28 baño mensual, día +85 desparasitación y día +350 refuerzo anual de vacunas) acompañado de calculadora de impacto mensual (ROI).

Adaptación Móvil: Navegación inferior fija para pantalla táctil, menú desplegable en encabezado y botón 📱 Vista móvil en la barra superior para previsualizar el formato de teléfono desde escritorio.

Cómo Ejecutar o Publicar

En local: Abre centro-veterinario-mandalay/index.html directamente en cualquier navegador moderno (no requiere servidor ni instalación de dependencias).

En GitHub Pages: Configura la publicación apuntando a la rama principal y abre la ruta /centro-veterinario-mandalay/ para visualizar la demo en vivo.