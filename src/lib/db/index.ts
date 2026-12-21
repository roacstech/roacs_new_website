import { Pool, type QueryResult, type QueryResultRow } from "pg";

declare global {
  var __roacsPgPool: Pool | undefined;
}

function getPool(): Pool {
  if (global.__roacsPgPool) {
    return global.__roacsPgPool;
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Add it to your .env file to connect to PostgreSQL."
    );
  }

  const useSsl = process.env.DATABASE_SSL === "true";

  const pool = new Pool({
    connectionString,
    ssl: useSsl ? { rejectUnauthorized: false } : undefined,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  });

  if (process.env.NODE_ENV !== "production") {
    global.__roacsPgPool = pool;
  }

  return pool;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<T>> {
  return getPool().query<T>(text, params);
}

export async function checkDbConnection(): Promise<{ ok: true; now: string }> {
  const result = await query<{ now: Date }>("SELECT NOW() AS now");
  return { ok: true, now: result.rows[0].now.toISOString() };
}
