require('dotenv').config()
const { Pool } = require('pg')

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    require: true,
    rejectUnauthorized: false,
  },
})

pool.on('connect', () => {
  console.log('🔌 PostgreSQL connected (Supabase Pooler)')
})

module.exports = pool
