require('dotenv').config();
const fs = require('fs');
const path = require('path');
const db = require('./services/db');

async function run() {
  try {
    const sql = fs.readFileSync(path.join(__dirname, '..', 'migrations', 'schema.sql'), 'utf8');
    console.log('Running migrations...');
    await db.query(sql);
    console.log('Migrations completed.');
    process.exit(0);
  } catch (err) {
    console.error('Migration error:', err);
    process.exit(1);
  }
}

run();
