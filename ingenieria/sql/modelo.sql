-- Esquema de ejemplo para Centro Veterinario Mandalay
-- Dialecto: SQLite 3.35 o superior. Todos los datos personales son ficticios.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS cliente (
    id_cliente INTEGER PRIMARY KEY,
    nombres TEXT NOT NULL,
    apellidos TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    correo TEXT NOT NULL,
    barrio TEXT,
    creado_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (whatsapp),
    UNIQUE (correo)
);

CREATE TABLE IF NOT EXISTS mascota (
    id_mascota INTEGER PRIMARY KEY,
    id_cliente INTEGER NOT NULL REFERENCES cliente(id_cliente),
    nombre TEXT NOT NULL,
    especie TEXT NOT NULL CHECK (especie IN ('Perro', 'Gato', 'Otro')),
    tamano TEXT CHECK (tamano IN ('Pequeno', 'Mediano', 'Grande', 'No aplica')),
    notas_coordinacion TEXT
);

CREATE TABLE IF NOT EXISTS servicio (
    id_servicio INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL UNIQUE,
    categoria TEXT NOT NULL,
    duracion_minutos INTEGER NOT NULL CHECK (duracion_minutos > 0),
    admite_reserva INTEGER NOT NULL DEFAULT 1 CHECK (admite_reserva IN (0, 1)),
    activo INTEGER NOT NULL DEFAULT 1 CHECK (activo IN (0, 1))
);

CREATE TABLE IF NOT EXISTS usuario (
    id_usuario INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    correo TEXT NOT NULL UNIQUE,
    rol TEXT NOT NULL CHECK (rol IN ('RECEPCION', 'PROFESIONAL', 'ADMIN')),
    hash_contrasena TEXT NOT NULL CHECK (length(hash_contrasena) >= 12),
    activo INTEGER NOT NULL DEFAULT 1 CHECK (activo IN (0, 1))
);

CREATE TABLE IF NOT EXISTS reserva (
    id_reserva INTEGER PRIMARY KEY,
    id_cliente INTEGER NOT NULL REFERENCES cliente(id_cliente),
    id_mascota INTEGER NOT NULL REFERENCES mascota(id_mascota),
    id_servicio INTEGER NOT NULL REFERENCES servicio(id_servicio),
    fecha_hora TEXT NOT NULL,
    modalidad TEXT NOT NULL CHECK (modalidad IN ('CLINICA', 'DOMICILIO', 'REMOTO')),
    estado TEXT NOT NULL CHECK (estado IN ('SOLICITADA', 'CONFIRMADA', 'REPROGRAMADA', 'CANCELADA', 'ATENDIDA')),
    canal TEXT NOT NULL CHECK (canal IN ('WEB', 'TELEFONO', 'PRESENCIAL', 'WHATSAPP')),
    creada_en TEXT NOT NULL,
    confirmada_por INTEGER REFERENCES usuario(id_usuario),
    notas TEXT,
    CHECK (estado <> 'CONFIRMADA' OR confirmada_por IS NOT NULL)
);

CREATE UNIQUE INDEX IF NOT EXISTS ux_reserva_confirmada_servicio_hora
ON reserva(id_servicio, fecha_hora)
WHERE estado = 'CONFIRMADA';

CREATE TABLE IF NOT EXISTS atencion (
    id_atencion INTEGER PRIMARY KEY,
    id_reserva INTEGER NOT NULL UNIQUE REFERENCES reserva(id_reserva),
    id_profesional INTEGER NOT NULL REFERENCES usuario(id_usuario),
    fecha_atencion TEXT NOT NULL,
    resumen_operativo TEXT,
    proximo_bano TEXT,
    proxima_desparasitacion TEXT,
    proxima_vacuna TEXT
);

CREATE TABLE IF NOT EXISTS consentimiento (
    id_consentimiento INTEGER PRIMARY KEY,
    id_cliente INTEGER NOT NULL REFERENCES cliente(id_cliente),
    tipo TEXT NOT NULL CHECK (tipo IN ('TRATAMIENTO_DATOS', 'RECORDATORIOS')),
    otorgado INTEGER NOT NULL CHECK (otorgado IN (0, 1)),
    version_texto TEXT NOT NULL,
    fecha_evento TEXT NOT NULL,
    canal TEXT NOT NULL CHECK (canal IN ('WEB', 'RECEPCION', 'WHATSAPP'))
);

CREATE TABLE IF NOT EXISTS recordatorio (
    id_recordatorio INTEGER PRIMARY KEY,
    id_mascota INTEGER NOT NULL REFERENCES mascota(id_mascota),
    id_reserva INTEGER REFERENCES reserva(id_reserva),
    id_atencion INTEGER REFERENCES atencion(id_atencion),
    tipo TEXT NOT NULL CHECK (tipo IN ('T24H', 'BANIO_28D', 'DESPARASITACION_85D', 'VACUNA_350D')),
    fecha_programada TEXT NOT NULL,
    fecha_envio TEXT,
    estado TEXT NOT NULL CHECK (estado IN ('PROGRAMADO', 'ENVIADO', 'CONFIRMADO', 'REPROGRAMADO', 'FALLIDO', 'OMITIDO_SIN_CONSENTIMIENTO')),
    respuesta_tutor TEXT,
    CHECK (
        (id_reserva IS NOT NULL AND id_atencion IS NULL)
        OR (id_reserva IS NULL AND id_atencion IS NOT NULL)
    )
);

CREATE TABLE IF NOT EXISTS auditoria (
    id_evento INTEGER PRIMARY KEY,
    id_usuario INTEGER REFERENCES usuario(id_usuario),
    entidad TEXT NOT NULL,
    id_entidad INTEGER NOT NULL,
    accion TEXT NOT NULL,
    fecha_evento TEXT NOT NULL,
    detalle TEXT
);

INSERT OR IGNORE INTO cliente
(id_cliente, nombres, apellidos, whatsapp, correo, barrio, creado_en) VALUES
(1, 'Lucia', 'Demo', '+573000000001', 'lucia@example.test', 'Mandalay', '2026-11-20 09:00:00'),
(2, 'Mateo', 'Demo', '+573000000002', 'mateo@example.test', 'Castilla', '2026-11-21 09:00:00'),
(3, 'Sara', 'Demo', '+573000000003', 'sara@example.test', 'Kennedy', '2026-11-22 09:00:00');

INSERT OR IGNORE INTO mascota
(id_mascota, id_cliente, nombre, especie, tamano, notas_coordinacion) VALUES
(1, 1, 'Nala', 'Perro', 'Mediano', 'Dato de demostracion'),
(2, 2, 'Milo', 'Gato', 'Pequeno', 'Dato de demostracion'),
(3, 3, 'Coco', 'Perro', 'Pequeno', 'Dato de demostracion');

INSERT OR IGNORE INTO servicio
(id_servicio, nombre, categoria, duracion_minutos, admite_reserva, activo) VALUES
(1, 'Consulta veterinaria', 'Salud', 40, 1, 1),
(2, 'Vacunacion', 'Salud', 30, 1, 1),
(3, 'Peluqueria canina', 'Bienestar', 90, 1, 1),
(4, 'Certificado de viaje', 'Documentacion', 45, 1, 1),
(5, 'Atencion a domicilio', 'Atencion', 60, 1, 1);

INSERT OR IGNORE INTO usuario
(id_usuario, nombre, correo, rol, hash_contrasena, activo) VALUES
(1, 'Recepcion demo', 'recepcion@example.test', 'RECEPCION', 'HASH_DEMO_REEMPLAZAR_01', 1),
(2, 'Profesional demo', 'profesional@example.test', 'PROFESIONAL', 'HASH_DEMO_REEMPLAZAR_02', 1),
(3, 'Admin demo', 'admin@example.test', 'ADMIN', 'HASH_DEMO_REEMPLAZAR_03', 1);

INSERT OR IGNORE INTO consentimiento
(id_consentimiento, id_cliente, tipo, otorgado, version_texto, fecha_evento, canal) VALUES
(1, 1, 'TRATAMIENTO_DATOS', 1, 'v1.0', '2026-11-20 09:00:00', 'WEB'),
(2, 1, 'RECORDATORIOS', 1, 'v1.0', '2026-11-20 09:00:00', 'WEB'),
(3, 2, 'TRATAMIENTO_DATOS', 1, 'v1.0', '2026-11-21 09:00:00', 'WEB'),
(4, 2, 'RECORDATORIOS', 0, 'v1.0', '2026-11-21 09:00:00', 'WEB'),
(5, 3, 'TRATAMIENTO_DATOS', 1, 'v1.0', '2026-11-22 09:00:00', 'RECEPCION'),
(6, 3, 'RECORDATORIOS', 1, 'v1.0', '2026-11-22 09:00:00', 'RECEPCION');

INSERT OR IGNORE INTO reserva
(id_reserva, id_cliente, id_mascota, id_servicio, fecha_hora, modalidad, estado, canal, creada_en, confirmada_por, notas) VALUES
(1, 1, 1, 3, '2026-12-10 10:00:00', 'CLINICA', 'ATENDIDA', 'WEB', '2026-12-01 08:00:00', 1, 'Cita de demostracion ya atendida'),
(2, 2, 2, 1, '2026-12-13 11:00:00', 'CLINICA', 'SOLICITADA', 'WEB', '2026-12-10 10:00:00', NULL, 'Pendiente de confirmacion'),
(3, 1, 1, 2, '2026-12-14 12:00:00', 'CLINICA', 'CANCELADA', 'WHATSAPP', '2026-12-08 14:00:00', 1, 'Cancelacion de ejemplo'),
(4, 3, 3, 4, '2026-12-12 10:00:00', 'CLINICA', 'CONFIRMADA', 'WEB', '2026-12-10 09:00:00', 1, 'Confirmada por recepcion'),
(5, 1, 1, 1, '2026-12-15 14:00:00', 'DOMICILIO', 'CONFIRMADA', 'TELEFONO', '2026-12-10 11:00:00', 1, 'Confirmada por recepcion'),
(6, 2, 2, 2, '2026-09-18 09:00:00', 'CLINICA', 'ATENDIDA', 'PRESENCIAL', '2026-09-15 09:00:00', 1, 'Atencion previa de ejemplo');

INSERT OR IGNORE INTO atencion
(id_atencion, id_reserva, id_profesional, fecha_atencion, resumen_operativo, proximo_bano, proxima_desparasitacion, proxima_vacuna) VALUES
(1, 1, 2, '2026-12-10 10:45:00', 'Servicio de peluqueria registrado', '2027-01-07', '2027-03-05', '2027-12-01'),
(2, 6, 2, '2026-09-18 09:30:00', 'Vacunacion registrada', NULL, '2026-12-12', '2027-09-18');

INSERT OR IGNORE INTO recordatorio
(id_recordatorio, id_mascota, id_reserva, id_atencion, tipo, fecha_programada, fecha_envio, estado, respuesta_tutor) VALUES
(1, 3, 4, NULL, 'T24H', '2026-12-11 09:00:00', NULL, 'PROGRAMADO', NULL),
(2, 1, NULL, 1, 'BANIO_28D', '2027-01-07 09:00:00', NULL, 'PROGRAMADO', NULL),
(3, 2, NULL, 2, 'DESPARASITACION_85D', '2026-12-11 09:00:00', NULL, 'OMITIDO_SIN_CONSENTIMIENTO', NULL),
(4, 2, NULL, 2, 'VACUNA_350D', '2027-09-18 09:00:00', NULL, 'PROGRAMADO', NULL),
(5, 1, 1, NULL, 'T24H', '2026-12-09 09:00:00', '2026-12-09 09:00:05', 'ENVIADO', 'SIN_RESPUESTA');

INSERT OR IGNORE INTO auditoria
(id_evento, id_usuario, entidad, id_entidad, accion, fecha_evento, detalle) VALUES
(1, 1, 'reserva', 4, 'CONFIRMAR', '2026-12-10 09:00:00', 'Confirmacion de ejemplo'),
(2, 2, 'atencion', 1, 'REGISTRAR', '2026-12-10 10:45:00', 'Atencion de peluqueria de ejemplo');

-- Q1. Catalogo publico de servicios activos.
SELECT id_servicio, nombre, categoria, duracion_minutos
FROM servicio
WHERE activo = 1 AND admite_reserva = 1
ORDER BY id_servicio;

-- Q2. Solicitudes futuras que requieren seguimiento operativo.
SELECT id_reserva, fecha_hora, estado, id_servicio
FROM reserva
WHERE fecha_hora >= '2026-12-11 00:00:00'
  AND estado IN ('SOLICITADA', 'CONFIRMADA', 'REPROGRAMADA')
ORDER BY fecha_hora;

-- Q3. Tutor y mascota asociados a una reserva.
SELECT r.id_reserva, c.nombres || ' ' || c.apellidos AS tutor,
       m.nombre AS mascota, s.nombre AS servicio, r.estado
FROM reserva r
JOIN cliente c ON c.id_cliente = r.id_cliente
JOIN mascota m ON m.id_mascota = r.id_mascota
JOIN servicio s ON s.id_servicio = r.id_servicio
WHERE r.id_reserva IN (2, 4, 5)
ORDER BY r.id_reserva;

-- Q4. Atenciones registradas con profesional y servicio.
SELECT a.id_atencion, m.nombre AS mascota, s.nombre AS servicio,
       u.nombre AS profesional, a.fecha_atencion
FROM atencion a
JOIN reserva r ON r.id_reserva = a.id_reserva
JOIN mascota m ON m.id_mascota = r.id_mascota
JOIN servicio s ON s.id_servicio = r.id_servicio
JOIN usuario u ON u.id_usuario = a.id_profesional
ORDER BY a.id_atencion;

-- Q5. Recordatorios elegibles para envío al cierre del 11 de diciembre de 2026.
WITH consentimiento_actual AS (
    SELECT id_cliente, tipo, otorgado,
           ROW_NUMBER() OVER (PARTITION BY id_cliente, tipo ORDER BY fecha_evento DESC, id_consentimiento DESC) AS rn
    FROM consentimiento
)
SELECT rm.id_recordatorio, m.nombre AS mascota, rm.tipo, rm.fecha_programada
FROM recordatorio rm
JOIN mascota m ON m.id_mascota = rm.id_mascota
JOIN consentimiento_actual ca
  ON ca.id_cliente = m.id_cliente AND ca.tipo = 'RECORDATORIOS' AND ca.rn = 1 AND ca.otorgado = 1
WHERE rm.estado = 'PROGRAMADO'
  AND rm.fecha_programada <= '2026-12-11 23:59:59'
ORDER BY rm.fecha_programada;

-- Q6. Conteo de recordatorios por estado.
SELECT estado, COUNT(*) AS cantidad
FROM recordatorio
GROUP BY estado
ORDER BY estado;

-- Q7. Estado más reciente de autorización de recordatorios por tutor.
WITH consentimiento_actual AS (
    SELECT id_cliente, tipo, otorgado,
           ROW_NUMBER() OVER (PARTITION BY id_cliente, tipo ORDER BY fecha_evento DESC, id_consentimiento DESC) AS rn
    FROM consentimiento
)
SELECT c.id_cliente, c.nombres || ' ' || c.apellidos AS tutor,
       CASE WHEN ca.otorgado = 1 THEN 'AUTORIZADO' ELSE 'NO AUTORIZADO' END AS estado
FROM cliente c
JOIN consentimiento_actual ca
  ON ca.id_cliente = c.id_cliente AND ca.tipo = 'RECORDATORIOS' AND ca.rn = 1
ORDER BY c.id_cliente;

-- Q8. Controles de integridad; cada conteo debe ser cero.
SELECT 'reservas sin tutor' AS control, COUNT(*) AS filas
FROM reserva r LEFT JOIN cliente c ON c.id_cliente = r.id_cliente WHERE c.id_cliente IS NULL
UNION ALL
SELECT 'atenciones sin reserva', COUNT(*)
FROM atencion a LEFT JOIN reserva r ON r.id_reserva = a.id_reserva WHERE r.id_reserva IS NULL
UNION ALL
SELECT 'recordatorios sin mascota', COUNT(*)
FROM recordatorio rm LEFT JOIN mascota m ON m.id_mascota = rm.id_mascota WHERE m.id_mascota IS NULL
UNION ALL
SELECT 'horarios confirmados duplicados', COUNT(*)
FROM (
  SELECT id_servicio, fecha_hora
  FROM reserva
  WHERE estado = 'CONFIRMADA'
  GROUP BY id_servicio, fecha_hora
  HAVING COUNT(*) > 1
);

