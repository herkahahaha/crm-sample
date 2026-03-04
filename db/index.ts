import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

// We use a mock db if DATABASE_URL is not provided so the app still runs in preview
const connectionString = process.env.DATABASE_URL;

let db: ReturnType<typeof drizzle<typeof schema>> | null = null;

if (connectionString) {
  const pool = new Pool({
    connectionString,
  });
  db = drizzle(pool, { schema });
}

export { db };
