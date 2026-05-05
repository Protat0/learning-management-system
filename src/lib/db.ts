// PostgreSQL connection pool — reads DATABASE_URL from environment variables

import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export default pool
