# Centro Veterinario Mandalay
## Demo interactiva y documentación de ingeniería

Este proyecto reúne el paquete comercial incluido por el usuario, el prototipo web de Centro Veterinario Mandalay y un desarrollo académico basado en la ruta del Manual Resuelto Caso Zonix.

El manual se usa como guía de estructura y método. Sus requisitos del negocio Zonix, sus datos de ejemplo y su modelo de televisores no se copian. El caso de aplicación es el Centro Veterinario Mandalay que aparece en el paquete.

## Alcance del proyecto

La demo permite recorrer el sitio clínico, solicitar servicios y observar simulaciones de reserva y contacto por WhatsApp. La interfaz es un prototipo. Este repositorio no incluye una API conectada, persistencia productiva, credenciales ni integración real con WhatsApp.

La documentación de ingeniería define un diseño objetivo para solicitudes de reserva, recepción, registro breve de atenciones y recordatorios sujetos a autorización. Las necesidades y políticas marcadas como supuestos deben validarse con la clínica antes de implementar.

## Documentación de ingeniería

- [Manual de ingeniería de software](ingenieria/Manual_ingenieria_software_Mandalay.md): tres unidades, requisitos, análisis, diseño y trazabilidad.
- [Esquema SQL y consultas](ingenieria/sql/modelo.sql): nueve tablas, restricciones y datos ficticios.
- [Resultados SQL](ingenieria/sql/resultados_consultas.md): ocho consultas ejecutadas y sus salidas.
- [Diagramas editables](ingenieria/diagramas/README.md): siete fuentes Mermaid y diagramas SVG individuales.
- [Wireframes](ingenieria/wireframes/4_pantallas.html): cuatro pantallas editables en HTML.
- [Presentación de síntesis](ingenieria/presentacion/presentacion_sintesis.pptx): doce diapositivas.

## Abrir la demo

Abre demo_centro_veterinario_mandalay.html en un navegador para recorrer el prototipo independiente incluido en el ZIP. El código fuente dividido del sitio también está publicado en [GitHub](https://github.com/Jhorlaos/Proyecto_ingenier-a_software/tree/main/centro-veterinario-mandalay).

## Ejecutar el modelo de datos

Abre ingenieria/sql/modelo.sql en SQLite 3.35 o posterior, por ejemplo con DB Browser for SQLite, y ejecútalo en una base nueva o en memoria. El archivo incluye consultas Q1 a Q8. Los datos usan correos del dominio reservado .test y no corresponden a pacientes reales.

## Material comercial conservado

Los documentos de prospección, arquitectura de valor, contrato y pipeline pertenecen al paquete original. El prospecto Studio 5 Carpintería se conserva como material comercial y no se mezcla con los requisitos del sistema veterinario.




