import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

async function main() {
  const now = await sql`SELECT now() AS ts, current_database() AS db, version() AS ver`;
  console.log('Connected:', now[0].db, '|', now[0].ts, '|', now[0].ver.split(',')[0]);
  process.exit(0);
}

main().catch((err) => {
  console.error('Connection failed:', err.message);
  process.exit(1);
});
