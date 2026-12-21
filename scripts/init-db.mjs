import fs from "node:fs";
import path from "node:path";
import pg from "pg";

// Minimal .env loader so we don't need an extra dotenv dependency
function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

async function main() {
  const rootDir = process.cwd();
  loadEnvFile(path.join(rootDir, ".env"));

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("ERROR: DATABASE_URL is missing in .env");
    process.exit(1);
  }

  const useSsl = process.env.DATABASE_SSL === "true";
  const schemaPath = path.join(rootDir, "src", "lib", "db", "schema.sql");
  const sql = fs.readFileSync(schemaPath, "utf8");

  const client = new pg.Client({
    connectionString,
    ssl: useSsl ? { rejectUnauthorized: false } : undefined,
  });

  try {
    console.log("Connecting to PostgreSQL...");
    await client.connect();
    const res = await client.query("SELECT NOW() AS now");
    console.log("Connected! Database time:", res.rows[0].now);

    console.log("Applying src/lib/db/schema.sql...");
    await client.query(sql);

    const tables = await client.query(
      `SELECT tablename
       FROM pg_tables
       WHERE schemaname = 'public'
         AND tablename IN ('admin_users', 'content_items', 'content_translations')
       ORDER BY tablename;`
    );
    console.log(
      "Tables ready:",
      tables.rows.map((r) => r.tablename).join(", ")
    );
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error("Database setup failed:", err.message);
  process.exit(1);
});
