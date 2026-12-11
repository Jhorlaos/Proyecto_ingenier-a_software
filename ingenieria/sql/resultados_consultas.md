# Resultados de las consultas SQL

**Motor:** SQLite ejecutado en memoria con Node.js SQLite  
**Versión del motor:** 3.54.1  
**Fecha de la corrida:** 11 de diciembre de 2026  
**Fuente:** modelo.sql, esquema y datos completamente ficticios

Se ejecutaron el DDL, las restricciones, los datos de ejemplo y las consultas Q1–Q8 del archivo modelo.sql. Las salidas siguientes corresponden a esa corrida.

## Q1. Catálogo público activo

| id_servicio | nombre | categoria | duracion_minutos |
| ---: | --- | --- | ---: |
| 1 | Consulta veterinaria | Salud | 40 |
| 2 | Vacunacion | Salud | 30 |
| 3 | Peluqueria canina | Bienestar | 90 |
| 4 | Certificado de viaje | Documentacion | 45 |
| 5 | Atencion a domicilio | Atencion | 60 |

## Q2. Solicitudes futuras que requieren seguimiento

| id_reserva | fecha_hora | estado | id_servicio |
| ---: | --- | --- | ---: |
| 4 | 2026-12-12 10:00:00 | CONFIRMADA | 4 |
| 2 | 2026-12-13 11:00:00 | SOLICITADA | 1 |
| 5 | 2026-12-15 14:00:00 | CONFIRMADA | 1 |

## Q3. Tutor y mascota por reserva

| id_reserva | tutor | mascota | servicio | estado |
| ---: | --- | --- | --- | --- |
| 2 | Mateo Demo | Milo | Consulta veterinaria | SOLICITADA |
| 4 | Sara Demo | Coco | Certificado de viaje | CONFIRMADA |
| 5 | Lucia Demo | Nala | Consulta veterinaria | CONFIRMADA |

## Q4. Atenciones con profesional y servicio

| id_atencion | mascota | servicio | profesional | fecha_atencion |
| ---: | --- | --- | --- | --- |
| 1 | Nala | Peluqueria canina | Profesional demo | 2026-12-10 10:45:00 |
| 2 | Milo | Vacunacion | Profesional demo | 2026-09-18 09:30:00 |

## Q5. Recordatorios elegibles al 11 de diciembre de 2026

| id_recordatorio | mascota | tipo | fecha_programada |
| ---: | --- | --- | --- |
| 1 | Coco | T24H | 2026-12-11 09:00:00 |

Milo queda excluido porque su autorización de recordatorios está retirada.

## Q6. Recordatorios por estado

| estado | cantidad |
| --- | ---: |
| ENVIADO | 1 |
| OMITIDO_SIN_CONSENTIMIENTO | 1 |
| PROGRAMADO | 3 |

## Q7. Estado de autorización más reciente

| id_cliente | tutor | estado |
| ---: | --- | --- |
| 1 | Lucia Demo | AUTORIZADO |
| 2 | Mateo Demo | NO AUTORIZADO |
| 3 | Sara Demo | AUTORIZADO |

## Q8. Controles de integridad

| control | filas |
| --- | ---: |
| reservas sin tutor | 0 |
| atenciones sin reserva | 0 |
| recordatorios sin mascota | 0 |
| horarios confirmados duplicados | 0 |



