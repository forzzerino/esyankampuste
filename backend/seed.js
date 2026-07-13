const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
const { Pool } = require('pg');

dotenv.config({
  path: "./config/config.env",
});

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_DATABASE,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: {
    rejectUnauthorized: false,
  },
});

async function main() {
  const sql = fs.readFileSync(path.join(__dirname, 'mock_data.sql'), 'utf-8');
  console.log("Seeding database...");
  await pool.query(sql);
  console.log("Seeding completed successfully!");
  await pool.end();
}

main().catch(err => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
