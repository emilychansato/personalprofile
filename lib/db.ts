import { Pool } from "pg";

// Prisma Postgres (provisioned via the Vercel dashboard's Storage tab)
// exposes a plain `postgres://` TCP connection string alongside its
// `prisma+postgres://` Accelerate proxy URL -- using the plain one means a
// standard `pg` connection works here, no Prisma client/Accelerate
// extension needed for a single-table guestbook.
//
// The Vercel integration was set up with a custom resource prefix
// ("STORAGE"), so the var it actually created is
// STORAGE_DATABASE_URL_DATABASE_URL, not plain DATABASE_URL -- this broke
// the production build outright (it throws at module load, which happens
// during Next's page-data-collection step) until this fallback chain went
// in. DATABASE_URL is still checked first for local dev, where it's set
// directly in .env.development.local under that plain name.
const connectionString = process.env.DATABASE_URL ?? process.env.STORAGE_DATABASE_URL_DATABASE_URL;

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

// Certificate validation left on (the default) -- rejectUnauthorized:false
// was set during initial setup, presumably to work around a cert-chain
// error, but Prisma Postgres's cert validates fine against Node's default
// trust store (confirmed by testing), so there's no reason to accept an
// unverified TLS connection to a database holding visitor data.
export const pool =
  global.__visitorPinsPool ??
  new Pool({
    connectionString,
    ssl: true,
  });

if (process.env.NODE_ENV !== "production") {
  global.__visitorPinsPool = pool;
}
