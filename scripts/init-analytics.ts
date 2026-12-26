import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);
const { query } = sql;

const STATEMENTS = [
  `CREATE EXTENSION IF NOT EXISTS pgcrypto`,
  `CREATE TABLE IF NOT EXISTS page_views (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id     UUID NOT NULL,
    visitor_id     UUID NOT NULL,
    path           TEXT NOT NULL,
    referrer       TEXT,
    referrer_source TEXT NOT NULL DEFAULT 'direct',
    country        TEXT,
    region         TEXT,
    city           TEXT,
    timezone       TEXT,
    device_type    TEXT NOT NULL DEFAULT 'unknown',
    browser        TEXT,
    os             TEXT,
    user_agent     TEXT,
    screen         TEXT,
    language       TEXT,
    created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    session_id       UUID PRIMARY KEY,
    visitor_id       UUID NOT NULL,
    started_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_seen_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    duration_seconds INTEGER NOT NULL DEFAULT 0,
    page_view_count  INTEGER NOT NULL DEFAULT 1,
    country          TEXT,
    device_type      TEXT,
    referrer_source  TEXT,
    is_bounce        BOOLEAN NOT NULL DEFAULT true
  )`,
  `CREATE INDEX IF NOT EXISTS idx_pv_created_at ON page_views (created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS idx_pv_session ON page_views (session_id)`,
  `CREATE INDEX IF NOT EXISTS idx_sess_started_at ON sessions (started_at DESC)`,
];

async function main() {
  for (const stmt of STATEMENTS) {
    await query(stmt);
    console.log('OK:', stmt.slice(0, 60).replace(/\s+/g, ' '));
  }
  console.log('Analytics schema initialized.');
  process.exit(0);
}

main().catch((err) => {
  console.error('Migration failed:', err.message);
  process.exit(1);
});
