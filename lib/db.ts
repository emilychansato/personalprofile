import { Pool } from "pg";

// Prisma Postgres (provisioned via the Vercel dashboard's Storage tab)
// exposes a plain `postgres://` TCP connection string alongside its
// `prisma+postgres://` Accelerate proxy URL -- using the plain one means a
// standard `pg` connection works here, no Prisma client/Accelerate
// extension needed for a single-table guestbook.
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "DATABASE_URL is not set. Provision a database from the Vercel dashboard (Storage tab), " +
      "then pull the connection string into .env.development.local for local dev."
  );
}

// A single pooled connection reused across requests -- each serverless
// function invocation would otherwise open a fresh TCP connection per
// request, which is slow and can exhaust the database's connection limit
// under any real traffic.
declare global {
  var __visitorPinsPool: Pool | undefined;
}

export const pool =
  global.__visitorPinsPool ??
  new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
  });

if (process.env.NODE_ENV !== "production") {
  global.__visitorPinsPool = pool;
}
