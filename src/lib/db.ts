import mysql from 'mysql2/promise';

let pool: mysql.Pool | null = null;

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
