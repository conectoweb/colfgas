-- ===================================================================
-- COLFGAS CONSTRUCCIONES S.A.S. - Esquema MySQL para Solicitudes
-- ===================================================================
-- Ejecutar en phpMyAdmin o cliente MySQL de Hostinger sobre la base de datos creada.

CREATE TABLE IF NOT EXISTS solicitudes_servicio (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(150) NOT NULL,
  telefono VARCHAR(30) NOT NULL,
  direccion VARCHAR(255) NOT NULL,
  servicios TEXT NOT NULL,
  detalles TEXT NULL,
  preferencia_contacto ENUM('whatsapp', 'llamada') NOT NULL DEFAULT 'whatsapp',
  consentimiento_aceptado TINYINT(1) NOT NULL DEFAULT 1,
  consentimiento_fecha DATETIME NOT NULL,
  fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_solicitudes_fecha_creacion (fecha_creacion),
  INDEX idx_solicitudes_telefono (telefono)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
