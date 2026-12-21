import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import pg from "pg";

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

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

async function main() {
  loadEnvFile(path.join(process.cwd(), ".env"));

  const [emailArg, passwordArg, nameArg] = process.argv.slice(2);
  if (!emailArg || !passwordArg) {
    console.error(
      "Usage: node scripts/create-admin.mjs <email> <password> [name]"
    );
    process.exit(1);
  }

  if (passwordArg.length < 8) {
    console.error("ERROR: Password must be at least 8 characters.");
    process.exit(1);
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("ERROR: DATABASE_URL is missing in .env");
    process.exit(1);
  }

  const email = emailArg.trim().toLowerCase();
  const name = (nameArg || "Admin").trim();
  const passwordHash = hashPassword(passwordArg);

  const client = new pg.Client({
    connectionString,
    ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : undefined,
  });

  try {
    await client.connect();
    await client.query(
      `INSERT INTO admin_users (email, password_hash, name, role, updated_at)
       VALUES ($1, $2, $3, 'ADMIN', NOW())
       ON CONFLICT (email) DO UPDATE SET
         password_hash = EXCLUDED.password_hash,
         name = EXCLUDED.name,
         role = 'ADMIN',
         updated_at = NOW()`,
      [email, passwordHash, name]
    );
    console.log(`Admin user ready: ${email} (${name})`);
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error("Failed to create admin user:", err.message);
  process.exit(1);
});
