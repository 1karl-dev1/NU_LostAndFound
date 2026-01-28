import pool from './db/connection.js';

pool.query('SELECT * FROM items LIMIT 1', (err, result) => {
  if (err) {
    console.error('Query error:', err);
  } else {
    console.log('Query successful:', result.rows);
  }
  process.exit(0);
});
