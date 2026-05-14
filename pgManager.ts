/*
import { Client } from 'pg';
import 'dotenv/config';
const client = new Client({
  host: 'aws-1-ap-south-1.pooler.supabase.com',
  port: 6543,
  user: 'postgres.upanvsjjnfunjhrrmgqs',
  password: String(process.env.DB_PASSWORD || ''),
  database: 'postgres',
  maxUses:4,
  ssl: {
    rejectUnauthorized: false
  }
})

async function run() {
  await client.connect()

  const res = await client.query('SELECT * FROM investor;')
  console.log(res.rows)

  //await client.end()
}

run()
export default client;
*/