-- Run once against the Neon/Postgres database (Vercel dashboard -> Storage
-- -> your database -> Query, or `psql "$DATABASE_URL" -f scripts/visitor-pins-schema.sql`)
-- after provisioning. Not run automatically -- this project has no migration
-- runner, and a one-table guestbook doesn't need one.
create table if not exists visitor_pins (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text not null,
  message text,
  lat double precision not null,
  lng double precision not null,
  ip_hash text not null,
  -- Returned once, only to the pin's own creator, in the POST response --
  -- never exposed via GET. The client stores it (localStorage) and sends
  -- it back to prove ownership when deleting a pin, the same "possession
  -- of a secret" model as the site's own unlock cookie, not real auth.
  edit_token uuid not null default gen_random_uuid(),
  created_at timestamptz not null default now()
);

create index if not exists visitor_pins_created_at_idx on visitor_pins (created_at desc);
create index if not exists visitor_pins_ip_hash_idx on visitor_pins (ip_hash, created_at desc);
