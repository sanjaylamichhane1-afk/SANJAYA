const fs = require('fs');
const path = require('path');
const pool = require('./db');
const sql = fs.readFileSync(path.join(__dirname, '../../db/schema.sql'), 'utf8');
(async () => {
  await pool.query(sql);
  console.log('Migrated');
  process.exit(0);
})();
