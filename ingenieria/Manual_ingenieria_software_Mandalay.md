# Manual de ingeniería de software
## Plataforma web de reservas y recordatorios para Centro Veterinario Mandalay

**Asignatura:** Ingeniería de Software  
**Versión:** 1.0  
**Fecha:** 11 de diciembre de 2026  
**Caso de estudio:** Centro Veterinario Mandalay, Bogotá  
**Estado:** ejercicio académico basado en el PRD y la demo incluidos en el proyecto

## Propósito y alcance

El manual de Zonix aporta la ruta de trabajo y los productos esperados: requisitos, análisis, diseño, base de datos, interfaces, arquitectura, trazabilidad y conclusiones. El caso Zonix de televisores funciona como ejemplo metodológico; sus roles, reglas, consultas y cifras no se trasladan a este proyecto.

El caso de negocio procede del paquete entregado y del PRD existente: una plataforma web para presentar servicios veterinarios, recibir solicitudes de cita y apoyar el seguimiento por WhatsApp. Se conserva ese alcance para Centro Veterinario Mandalay. El prospecto de Studio 5 Carpintería aparece en materiales comerciales del paquete, pero no forma parte de este sistema.

La demo HTML representa un prototipo de interfaz. El backend, la persistencia, el inicio de sesión real y la integración con WhatsApp se documentan como diseño objetivo; este repositorio no afirma que estén desplegados.

## Supuestos que deben validarse con la clínica

Las entrevistas descritas son ejemplos académicos y no entrevistas realizadas. El PRD original aporta necesidades iniciales, pero el personal debe confirmar los procesos y políticas.

| Supuesto | Valor de trabajo | Validación pendiente |
| --- | --- | --- |
| Reserva web | La persona solicita un turno y recepción lo confirma | Horarios, duración y capacidad por servicio |
| Datos personales | Se piden solo datos necesarios para responder y coordinar la cita | Aviso, autorización y política de conservación |
| Recordatorios | T-24 horas y ciclos posteriores de baño, desparasitación y vacuna | Frecuencias clínicas y plantillas autorizadas |
| Canal | La demo prepara el contacto por WhatsApp | Número oficial, proveedor, costos y credenciales |
| Metas no funcionales | P95 menor a 2 segundos y disponibilidad objetivo del 98 % | Infraestructura y línea base real |
| Tarifas | La demo puede mostrar estimaciones | Tarifario oficial y condiciones |

# Unidad 1. Requisitos

## 1.1 Objetivo

Definir requisitos claros y comprobables para una plataforma web que publique servicios, reciba solicitudes de reserva y permita a recepción registrar atenciones y preparar recordatorios, respetando los permisos por rol y el consentimiento de contacto.

## 1.2 Interesados

| ID | Interesado | Necesidad | Influencia | Estrategia |
| --- | --- | --- | --- | --- |
| I-01 | Propietario o gerente | Revisar solicitudes, servicios, agenda y resultados | Alta | Validar alcance y reglas |
| I-02 | Recepción | Buscar clientes y coordinar, confirmar o reprogramar citas | Alta | Revisar flujos de trabajo |
| I-03 | Veterinario y equipo de peluquería | Consultar agenda y registrar atenciones y próximas fechas | Media | Validar datos requeridos |
| I-04 | Tutor de mascota | Consultar servicios y solicitar una cita sin exponer datos ajenos | Media | Probar formularios en móvil |
| I-05 | Responsable técnico | Mantener sitio, base de datos, copias y seguridad | Alta | Acordar controles y operación |
| I-06 | Responsable de privacidad | Revisar finalidades, consentimiento, retención y baja | Alta | Validar textos y procedimiento |

## 1.3 Elicitación de ejemplo y problemas del enunciado

Las frases siguientes son escenarios simulados para orientar una futura entrevista. No son citas de personas reales.

| Interesado | Ejemplo de necesidad |
| --- | --- |
| Gerencia | “Quiero saber qué solicitudes entraron y cuáles siguen sin confirmarse.” |
| Recepción | “Necesito encontrar al tutor y a su mascota rápido, y dejar claro si el turno está confirmado.” |
| Equipo veterinario | “Al cerrar una atención quiero anotar cuándo conviene recordar el próximo baño o vacuna.” |
| Tutor | “Quiero ver qué servicios ofrecen y enviar una solicitud desde el celular.” |
| Privacidad | “Los mensajes de seguimiento deben parar cuando la persona retire su autorización.” |

| Frase o situación inicial | Problema | Mejora |
| --- | --- | --- |
| “Reservar una cita” | No aclara si el turno queda confirmado | RF-03 y RF-06 separan solicitud de confirmación |
| “Recordatorios por WhatsApp” | No define consentimiento, horario ni baja | RF-13 a RF-16 y RN-03, RN-04 |
| “Panel de recepción” | No indica quién puede entrar ni qué ve | RF-09 a RF-11 y RNF-02 |
| “Datos de mascotas” | Puede confundirse con una historia clínica completa | Se limita a coordinación de citas y próximas fechas |
| “Próxima fecha sugerida” | No define quién la determina | El profesional registra fechas; el sistema calcula el envío |
| “Disponibilidad en línea” | No hay calendario ni cupos confirmados en el paquete | Se valida con recepción antes de ofrecer disponibilidad automática |

## 1.4 Requisitos funcionales

Prioridad: M = necesario para la primera versión; S = conveniente; C = posterior o condicionado a integración.

| ID | Requisito | Prioridad | Fuente | Criterio de aceptación |
| --- | --- | --- | --- | --- |
| RF-01 | El sistema debe mostrar el catálogo de servicios, su descripción, modalidad y datos de contacto. | M | I-01, I-04 | Cada servicio activo aparece en el sitio y abre su detalle. |
| RF-02 | El sistema debe permitir filtrar servicios por categoría y modalidad. | S | I-04 | Los filtros reducen la lista sin ocultar servicios activos. |
| RF-03 | El sistema debe permitir al tutor enviar una solicitud con servicio, mascota, modalidad y fecha preferida. | M | I-04 | Una solicitud válida queda registrada con identificador y estado SOLICITADA. |
| RF-04 | El sistema debe capturar nombre del tutor, medio de contacto y nombre/especie de la mascota. | M | I-02, I-04 | El formulario identifica campos requeridos antes de guardar. |
| RF-05 | El sistema debe registrar por separado la autorización de tratamiento de datos y la autorización de recordatorios. | M | I-06 | La fecha, versión del texto, finalidad y canal quedan asociados al tutor. |
| RF-06 | El sistema debe mostrar una constancia de envío y preparar un mensaje para que el tutor contacte a recepción por WhatsApp. | M | I-02, I-04 | La confirmación contiene el número de solicitud y el enlace correcto. |
| RF-07 | El sistema debe distinguir los estados SOLICITADA, CONFIRMADA, REPROGRAMADA, CANCELADA y ATENDIDA. | M | I-02 | Recepción puede consultar el estado actual de cada solicitud. |
| RF-08 | El sistema debe impedir que recepción confirme dos reservas del mismo servicio y horario. | M | I-02, I-05 | El segundo intento se rechaza y conserva la primera reserva. |
| RF-09 | El sistema debe autenticar a usuarios internos con cuenta activa. | M | I-01, I-05 | Una cuenta inválida o inactiva no accede al panel. |
| RF-10 | El sistema debe restringir funciones por rol de recepción, profesional y administrador. | M | I-01, I-05 | Cada rol ve solo sus funciones autorizadas. |
| RF-11 | El sistema debe permitir buscar solicitudes por tutor, mascota, fecha y estado. | M | I-02 | Una búsqueda devuelve coincidencias sin mostrar clientes no relacionados al público. |
| RF-12 | El sistema debe permitir al equipo registrar servicio realizado y fechas recomendadas de seguimiento. | M | I-03 | La atención queda asociada a mascota, servicio y profesional. |
| RF-13 | El sistema debe calcular la fecha objetivo de recordatorios T-24h, baño, desparasitación y vacuna. | M | I-03 | Cada fecha se calcula desde la reserva o atención y queda visible para revisión. |
| RF-14 | El sistema debe generar una cola de recordatorios solo para tutores con autorización vigente. | M | I-02, I-06 | Los registros sin autorización no aparecen en la cola de envío. |
| RF-15 | El sistema debe guardar estado, fecha y resultado de cada intento de envío. | S | I-02, I-05 | La bitácora muestra programado, enviado, confirmado, reprogramado, fallido u omitido. |
| RF-16 | El sistema debe permitir al tutor solicitar la baja de recordatorios y detener futuros envíos. | M | I-04, I-06 | Tras la baja, el tutor queda excluido de la cola de campañas. |
| RF-17 | El sistema debe permitir a recepción confirmar, reprogramar y cancelar solicitudes con registro de quién hizo el cambio. | M | I-02 | Cada cambio guarda usuario, hora y estado anterior/nuevo. |
| RF-18 | El sistema debe permitir al administrador activar o desactivar servicios y mantener sus datos públicos. | S | I-01, I-05 | El catálogo refleja el cambio sin afectar atenciones históricas. |

## 1.5 Requisitos no funcionales

Los valores marcados como propuestos requieren aprobación del cliente y medición del entorno.

| ID | Categoría | Requisito medible | Fuente |
| --- | --- | --- | --- |
| RNF-01 | Privacidad | El sistema solicita solo datos necesarios para coordinar el servicio y registra la finalidad y autorización aplicables. | I-06 |
| RNF-02 | Seguridad | Las contraseñas se guardan con un algoritmo de hash para contraseñas y sal; las rutas internas aplican control por rol. | I-05 |
| RNF-03 | Transporte | El sitio y el panel usan HTTPS; ningún formulario interno transmite datos por HTTP. | I-05 |
| RNF-04 | Rendimiento | Las páginas principales responden en menos de 2 s en el percentil 95 con 20 sesiones simultáneas, como meta propuesta. | I-04, I-05 |
| RNF-05 | Usabilidad | Las tareas de consulta y solicitud se pueden completar desde una pantalla de 360 px sin desplazamiento horizontal. | I-04 |
| RNF-06 | Accesibilidad | Formularios operables con teclado, etiquetas asociadas y contraste de texto WCAG AA en flujos principales. | I-04 |
| RNF-07 | Respaldo | Se genera una copia diaria y se define un procedimiento de restauración con pérdida máxima objetivo de 24 h. | I-05 |
| RNF-08 | Mensajería | El sistema envía recordatorios entre 9:00 y 18:00 hora de Bogotá y conserva prueba de consentimiento y baja. | I-06 |

## 1.6 Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-01 | Una solicitud web queda SOLICITADA y el turno se considera confirmado solo cuando recepción lo confirma. |
| RN-02 | Recepción no confirma otra reserva del mismo servicio en un horario ya confirmado. |
| RN-03 | El sistema programa recordatorios únicamente cuando existe autorización vigente para esa finalidad. |
| RN-04 | La baja de mensajes bloquea futuros recordatorios, aunque existan atenciones anteriores. |
| RN-05 | Solo personal autenticado con rol autorizado puede cambiar estados de una reserva. |
| RN-06 | Esta versión no conserva historia clínica, diagnóstico, fórmula ni datos de pago. |

## 1.7 Criterios de aceptación

1. **Solicitud web:** con los campos requeridos y autorización de datos, el sistema genera una solicitud SOLICITADA. Sin autorización no persiste el registro. La página muestra el identificador y el canal de contacto.
2. **Operación de recepción:** un usuario activo puede buscar una solicitud y cambiarla a CONFIRMADA. Una cuenta inactiva no entra y el sistema rechaza un horario ya confirmado para el mismo servicio.
3. **Seguimiento:** una atención puede guardar fecha recomendada. La cola incluye solo tutores con autorización de recordatorios. Al registrar una baja, la cola excluye sus futuros mensajes.

# Unidad 2. Análisis

## 2.1 Actores

| Actor | Tipo | Responsabilidad |
| --- | --- | --- |
| Tutor de mascota | Primario | Consultar servicios, solicitar cita y retirar autorización |
| Recepcionista | Primario | Revisar solicitudes, confirmar, reprogramar y cancelar |
| Profesional veterinario o peluquero | Primario | Consultar agenda y registrar la atención |
| Administrador | Primario | Mantener usuarios y catálogo de servicios |
| Programador diario | Secundario | Preparar la cola de recordatorios elegibles |
| Proveedor de WhatsApp | Secundario | Entregar mensajes y reportar estado cuando se integre |

## 2.2 Casos de uso

El diagrama editable y su imagen vectorial están en la carpeta diagramas.

| ID | Caso de uso | Actor principal | Requisitos |
| --- | --- | --- | --- |
| CU-01 | Consultar servicios | Tutor | RF-01, RF-02 |
| CU-02 | Solicitar reserva | Tutor | RF-03, RF-04, RF-05, RF-06 |
| CU-03 | Retirar autorización de mensajes | Tutor | RF-16 |
| CU-04 | Gestionar solicitud de reserva | Recepcionista | RF-07, RF-08, RF-11, RF-17 |
| CU-05 | Consultar agenda | Recepcionista, profesional | RF-11 |
| CU-06 | Registrar atención | Profesional | RF-12 |
| CU-07 | Mantener catálogo | Administrador | RF-18 |
| CU-08 | Preparar recordatorios | Programador diario | RF-13, RF-14 |
| CU-09 | Registrar resultado de envío | Proveedor, sistema | RF-15 |
| CU-10 | Administrar usuarios | Administrador | RF-09, RF-10 |

Relaciones: CU-02 incluye la captura de datos y autorización. CU-04 extiende sus pasos con confirmar, reprogramar o cancelar. CU-08 incluye verificar consentimiento. CU-09 extiende el envío cuando se conecte un proveedor externo.

## 2.3 Especificaciones de casos de uso

### CU-02. Solicitar reserva

**Actor principal:** tutor de mascota.  
**Precondiciones:** el catálogo está disponible; el servicio admite solicitudes.  
**Postcondición de éxito:** el sistema guarda una solicitud SOLICITADA y muestra su identificador.  
**Disparador:** el tutor selecciona “Solicitar cita”.

| Paso | Actor / sistema | Acción |
| --- | --- | --- |
| 1 | Tutor | Elige un servicio, modalidad y horario preferido. |
| 2 | Sistema | Muestra los datos necesarios del tutor y de la mascota. |
| 3 | Tutor | Completa los campos y marca autorización de datos. |
| 4 | Tutor | Marca autorización de recordatorios si desea recibirlos. |
| 5 | Sistema | Valida formato, campos y servicio activo. |
| 6 | Sistema | Registra la solicitud con estado SOLICITADA y devuelve un identificador. |
| 7 | Sistema | Presenta el enlace de contacto a recepción por WhatsApp. |

**Alternos y excepciones**

- 3a. Falta un campo requerido: el sistema indica el campo y conserva lo demás.
- 4a. El tutor no acepta recordatorios: el sistema no crea consentimiento de mensajes y permite continuar si aceptó tratamiento necesario.
- 5a. Servicio inactivo: el sistema no guarda la solicitud y pide elegir otro servicio.
- 6a. El horario ya está confirmado para el servicio: el sistema pide escoger otro horario.
- 6b. Falla la base de datos: el sistema no muestra una solicitud exitosa y ofrece intentar de nuevo.

### CU-04. Gestionar solicitud de reserva

**Actor principal:** recepcionista.  
**Precondiciones:** sesión activa con rol de recepción o administrador; solicitud existente.  
**Postcondición de éxito:** el sistema conserva el estado nuevo y registra actor y hora.  
**Disparador:** recepción abre una solicitud.

1. Recepción busca por identificador, fecha, tutor o mascota.
2. El sistema muestra datos mínimos, servicio, horario solicitado y estado.
3. Recepción revisa disponibilidad y confirma, reprograma o cancela.
4. El sistema valida permisos y ausencia de conflicto.
5. El sistema registra el nuevo estado y una entrada de auditoría.
6. Recepción contacta al tutor con la decisión.

**Alternos y excepciones**

- 1a. Sin resultados: el sistema informa que no encontró coincidencias.
- 3a. No hay disponibilidad: recepción propone otro horario; el tutor debe aceptar la reprogramación.
- 4a. Conflicto de horario: el sistema rechaza la confirmación y conserva la solicitud.
- 4b. Rol sin permiso: el sistema niega el cambio y conserva evidencia del intento.
- 5a. Falla el guardado: el estado anterior permanece.

### CU-08. Preparar recordatorios

**Actor principal:** programador diario.  
**Precondiciones:** existe una atención o reserva con fecha objetivo; consentimiento vigente; proveedor configurado para envío.  
**Postcondición de éxito:** se agrega una tarea elegible a la cola; el proveedor confirma el envío en CU-09.  
**Disparador:** ejecución diaria programada.

1. El programador busca recordatorios cuya fecha llegó.
2. El sistema verifica el estado del tutor, consentimiento, horario permitido y duplicados.
3. El sistema excluye las bajas, los registros ya enviados y los datos incompletos.
4. El sistema crea una tarea con estado PROGRAMADO.
5. Cuando el proveedor está integrado, el sistema envía una plantilla aprobada.
6. El sistema registra respuesta, resultado o error.

**Alternos y excepciones**

- 2a. No hay autorización: marca OMITIDO y conserva el motivo, sin enviar.
- 2b. Fuera de la franja 9:00–18:00 Bogotá: mantiene la tarea para el siguiente horario permitido.
- 3a. Ya existe un intento vigente: no crea un duplicado.
- 5a. Proveedor no configurado: la tarea queda pendiente; el sistema no afirma que envió el mensaje.
- 6a. Error de entrega: registra FALLIDO para revisión de recepción.

## 2.4 Glosario

| Término | Definición |
| --- | --- |
| Tutor | Persona responsable de la mascota |
| Solicitud | Petición de cita aún pendiente de confirmación |
| Reserva | Solicitud gestionada en agenda con un estado |
| Atención | Servicio realizado por personal de la clínica |
| Recordatorio | Mensaje planificado a partir de una cita o fecha recomendada |
| Consentimiento | Autorización específica, fechada y asociada a una finalidad |
| Baja | Retiro de autorización para recibir mensajes futuros |
| P95 | Tiempo bajo el cual responde el 95 % de las solicitudes medidas |

## 2.5 Matriz de trazabilidad RF × CU

| Requisito | Caso(s) de uso |
| --- | --- |
| RF-01, RF-02 | CU-01 |
| RF-03, RF-04, RF-05, RF-06 | CU-02 |
| RF-07, RF-08, RF-11, RF-17 | CU-04 |
| RF-09, RF-10 | CU-10 |
| RF-12 | CU-06 |
| RF-13, RF-14 | CU-08 |
| RF-15 | CU-09 |
| RF-16 | CU-03 |
| RF-18 | CU-07 |

Todos los requisitos funcionales aparecen en al menos un caso de uso.

# Unidad 3. Diseño

## 3.1 Diagrama de clases

El modelo contiene nueve clases del dominio: Cliente, Mascota, Servicio, Reserva, Atención, Usuario, Consentimiento, Recordatorio y EventoAuditoria. La asociación principal es Cliente 1 a 0..* Mascota; Mascota 1 a 0..* Reserva y Atención; Servicio 1 a 0..* Reserva; Atención 1 a 0..* Recordatorio. El diagrama editable se entrega como Mermaid y la imagen vectorial como SVG.

## 3.2 Modelo entidad–relación

El esquema usa nueve tablas: cliente, mascota, servicio, usuario, reserva, atencion, consentimiento, recordatorio y auditoria. Las claves foráneas preservan relaciones entre tutor, mascota, servicio, solicitud y atención. Las restricciones comprueban estados, roles, autorizaciones y consistencia de fechas. El esquema ejecutable y los datos ficticios están en sql/modelo.sql.

## 3.3 Interfaz de usuario

El archivo wireframes/4_pantallas.html contiene cuatro pantallas editables en HTML: sitio y catálogo, solicitud de reserva, bandeja de recepción y registro rápido de atención. La demo comercial del proyecto sigue siendo un prototipo visual; estos wireframes muestran el flujo objetivo de la aplicación.

Decisiones principales: mostrar el estado de la solicitud, solicitar solo los datos necesarios, separar autorización de datos de autorización de recordatorios, conservar etiquetas visibles y permitir navegación desde teclado.

## 3.4 Paquetes y arquitectura

| Paquete | Responsabilidad | Dependencia |
| --- | --- | --- |
| Presentación | Sitio público y panel interno | Aplicación |
| Aplicación | Casos de uso, validaciones y permisos | Dominio |
| Dominio | Entidades y reglas de negocio | Ninguna capa externa |
| Infraestructura | Repositorios SQL, programador y adaptador de WhatsApp | Dominio y servicios externos |

La arquitectura propuesta usa cliente web, API de aplicación, base relacional y un trabajador de tareas programadas. El proveedor de WhatsApp se mantiene detrás de un adaptador para poder reemplazarlo sin cambiar las reglas del dominio.

## 3.5 Diagramas de actividad

Se entregan dos flujos editables e ilustrados: solicitud y confirmación de una reserva, y preparación/envío de recordatorios con validación de consentimiento, horario y baja.

## 3.6 Despliegue

El navegador del tutor y los equipos internos se conectan por HTTPS a la aplicación. La API y el trabajador programado se ejecutan en el entorno de aplicación y acceden a la base de datos con credenciales de mínimo privilegio. El proveedor de mensajería solo recibe solicitudes elegibles. Las copias diarias se almacenan separadas del servidor de producción. La topología es propuesta y requiere decisiones de infraestructura del cliente.

## 3.7 Script SQL y resultados

El esquema está escrito para SQLite con claves foráneas activadas, lo que permite ejecutarlo en DB Browser for SQLite. Los datos usan nombres y contactos de ejemplo con dominios reservados .test. La base de ejemplo no contiene datos de pacientes reales.

El archivo sql/resultados_consultas.md registra ocho consultas ejecutadas sobre el esquema, los datos y sus resultados. Incluye un control de duplicados y la exclusión de tutores sin autorización de recordatorios.

## 3.8 Trazabilidad de extremo a extremo

| Requisito | Caso de uso | Clases | Tablas | Pantalla | Consulta |
| --- | --- | --- | --- | --- | --- |
| RF-01, RF-02 | CU-01 | Servicio | servicio | P-01 | Q1 |
| RF-03 a RF-06 | CU-02 | Cliente, Mascota, Consentimiento, Reserva | cliente, mascota, consentimiento, reserva | P-02 | Q2, Q3 |
| RF-07, RF-08, RF-17 | CU-04 | Reserva, Usuario, EventoAuditoria | reserva, usuario, auditoria | P-03 | Q2, Q8 |
| RF-09, RF-10 | CU-10 | Usuario | usuario | P-03 | Q8 |
| RF-11 | CU-04, CU-05 | Cliente, Mascota, Reserva | cliente, mascota, reserva | P-03 | Q3 |
| RF-12 | CU-06 | Atención, Usuario, Mascota | atencion, usuario, mascota | P-04 | Q4 |
| RF-13, RF-14 | CU-08 | Consentimiento, Atención, Recordatorio | consentimiento, atencion, recordatorio | P-04 | Q5 |
| RF-15 | CU-09 | Recordatorio, EventoAuditoria | recordatorio, auditoria | P-04 | Q6 |
| RF-16 | CU-03 | Cliente, Consentimiento | cliente, consentimiento | P-02 | Q7 |
| RF-18 | CU-07 | Servicio, Usuario | servicio, usuario | P-03 | Q1 |

## 3.9 Lista de verificación

| Criterio | Resultado |
| --- | --- |
| Cada RF tiene fuente, prioridad y criterio | Sí |
| Todo RF aparece en un caso de uso | Sí, matriz RF × CU |
| Se especifican alternos y excepciones | Sí, CU-02, CU-04 y CU-08 |
| Clases y tablas se corresponden | Sí, nueve entidades persistentes |
| El SQL se ejecuta con datos de ejemplo | Sí, evidencia en resultados_consultas.md |
| Se diseñan cuatro pantallas | Sí, HTML editable |
| Se incluyen dos actividades y despliegue | Sí, Mermaid y SVG |
| La trazabilidad llega a prueba SQL | Sí, Q1 a Q8 |

# Conclusiones

El caso de Mandalay permite aplicar la ruta del manual de Zonix sin copiar sus requisitos. La plataforma trabaja con reservas y seguimiento veterinario, por lo que las reglas centrales pasan a ser la confirmación humana del turno, el manejo de permisos y la autorización diferenciada para mensajes.

La separación entre solicitud y cita confirmada reduce confusiones para el tutor y recepción. La restricción de horario confirmado en la base de datos refuerza esa regla cuando dos usuarios intentan ocupar el mismo espacio.

El modelo limita los datos a coordinación de servicios y fechas de seguimiento. No implementa historia clínica electrónica ni pagos. Antes de una puesta en producción, la clínica debe validar los textos de autorización, calendario, tarifario, retención de datos, proveedor de WhatsApp y controles de seguridad.

La matriz de trazabilidad vincula requisitos con casos de uso, clases, tablas, pantallas y consultas. Si el alcance cambia, la matriz permite localizar los artefactos que deben revisarse.

## Fuentes del proyecto

- PRD de la plataforma web y recordatorios incluido en la raíz.
- Demo interactiva de Centro Veterinario Mandalay incluida en el paquete.
- Manual Resuelto Caso Zonix, usado como guía de estructura y método.

