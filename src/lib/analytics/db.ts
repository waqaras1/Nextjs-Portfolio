import { neon, type NeonQueryFunction } from '@neondatabase/serverless';

let cachedSql: NeonQueryFunction<false, false> | null = null;

function getSql(): NeonQueryFunction<false, false> {
  if (!cachedSql) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error('DATABASE_URL environment variable is not configured.');
    }
    cachedSql = neon(connectionString);
  }
  return cachedSql;
}

export const sql: NeonQueryFunction<false, false> = new Proxy(
  ((...args: Parameters<NeonQueryFunction<false, false>>) =>
    getSql()(...args)) as NeonQueryFunction<false, false>,
  {
    get(_target, prop) {
      return Reflect.get(getSql(), prop);
    },
  },
);
