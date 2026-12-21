import mysql, { type Pool } from "mysql2/promise";

let pool: Pool | undefined;

function createPool() {
  const url = process.env["DATABASE_URL"]?.trim();
  if (url) return mysql.createPool(url);

  const host = process.env["MYSQL_HOST"]?.trim();
  const user = process.env["MYSQL_USER"]?.trim();
  const database = process.env["MYSQL_DATABASE"]?.trim();
  const password = process.env["MYSQL_PASSWORD"] ?? "";

  if (!host || !user || !database) {
    throw new Error("Database is not configured.");
  }

  return mysql.createPool({
    host,
    user,
    password,
    database,
    port: Number(process.env["MYSQL_PORT"] || 3306),
    waitForConnections: true,
    connectionLimit: 5,
  });
}

export function getPool() {
  if (!pool) pool = createPool();
  return pool;
}

let contentTable: Promise<void> | undefined;
let locationColumn: Promise<void> | undefined;

export function ensureRegistrationLocation() {
  if (!locationColumn) {
    locationColumn = getPool()
      .query("ALTER TABLE registrations ADD COLUMN location VARCHAR(160) NULL")
      .then(() => undefined)
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : "";
        if (message.includes("Duplicate column")) return;
        locationColumn = undefined;
        throw error;
      });
  }
  return locationColumn;
}

export function ensureContentTable() {
  if (!contentTable) {
    contentTable = getPool()
      .query(
        `CREATE TABLE IF NOT EXISTS posts (
          id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
          title VARCHAR(160) NOT NULL,
          body TEXT NOT NULL,
          image_path VARCHAR(255) NULL,
          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (id)
        )`,
      )
      .then(() => undefined)
      .catch((error: unknown) => {
        contentTable = undefined;
        throw error;
      });
  }
  return contentTable;
}
