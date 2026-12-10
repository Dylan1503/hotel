import { pool } from './config/db.js';

async function testDB() {
  try {
    const res = await pool.query('SELECT NOW()');
    console.log('Heure PostgreSQL :', res.rows[0]);
  } catch (err) {
    console.error('Erreur PostgreSQL :', err);
  } finally {
    pool.end(); // ferme la connexion après test
  }
}

testDB();
