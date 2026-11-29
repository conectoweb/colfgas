import mysql from 'mysql2/promise';

let pool: mysql.Pool | null = null;
let tableEnsured = false;

export function getDbDiagnostics() {
  const rawPort = Number(process.env.DB_PORT || '3306');
  return {
    hasHost: Boolean(process.env.DB_HOST?.trim()),
    hasPort: Boolean(process.env.DB_PORT?.trim()),
    port: Number.isFinite(rawPort) && rawPort > 0 ? rawPort : 3306,
    hasName: Boolean(process.env.DB_NAME?.trim()),
    hasUser: Boolean(process.env.DB_USER?.trim()),
    hasPassword: Boolean(process.env.DB_PASSWORD),
  };
}

function getDbConfig() {
  const host = process.env.DB_HOST?.trim();
  const port = Number(process.env.DB_PORT || '3306');
  const database = process.env.DB_NAME?.trim();
  const user = process.env.DB_USER?.trim();
  const password = process.env.DB_PASSWORD;

  if (!host || !database || !user || !password) {
    throw new Error('DB_CONFIG_MISSING');
  }

  return {
    host,
    port: Number.isFinite(port) && port > 0 ? port : 3306,
    database,
    user,
    password,
    connectTimeout: 10000,
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
  };
}

export function getMysqlPool(): mysql.Pool {
  if (!pool) {
    pool = mysql.createPool(getDbConfig());
  }
  return pool;
}

export async function testDatabaseConnection(
  activePool: mysql.Pool
): Promise<void> {
  await activePool.query('SELECT 1');
}

export async function checkSolicitudesTableExists(
  activePool: mysql.Pool
): Promise<boolean> {
  const [rows] = await activePool.query<mysql.RowDataPacket[]>(
    "SHOW TABLES LIKE 'solicitudes_servicio'"
  );
  return Array.isArray(rows) && rows.length > 0;
}

export async function ensureSolicitudesTable(
  activePool: mysql.Pool
): Promise<void> {
  if (tableEnsured) return;

  await testDatabaseConnection(activePool);

  await activePool.execute(`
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
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  tableEnsured = true;
}
