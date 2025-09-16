import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

// Create PostgreSQL connection pool
const pool = new Pool({
  connectionString: "postgresql://newone:tl5kc9yoGqpxu6@108.175.14.173:5432/dreamapps_",
})

export const db = drizzle(pool, { schema })

// Export schema for use in other files
export * from './schema'
