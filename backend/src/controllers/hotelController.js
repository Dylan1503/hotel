import { pool } from "../config/db.js";

export const getHotelConfig = async (req, res) => {
  const result = await pool.query("SELECT * FROM hotel_config ORDER BY id LIMIT 1");
  res.json(result.rows[0] || null);
};

// Une seule ligne de configuration pour tout l'hôtel : on met à jour la
// première si elle existe, sinon on la crée (upsert manuel plutôt qu'une
// contrainte unique arbitraire, la table ne contient jamais qu'une ligne).
export const updateHotelConfig = async (req, res) => {
  const { nom, adresse, latitude, longitude, email, telephone } = req.body;

  const existing = await pool.query("SELECT id FROM hotel_config ORDER BY id LIMIT 1");

  let result;
  if (existing.rows.length > 0) {
    result = await pool.query(
      `UPDATE hotel_config SET nom=$1, adresse=$2, latitude=$3, longitude=$4, email=$5, telephone=$6
       WHERE id=$7 RETURNING *`,
      [nom, adresse, latitude, longitude, email, telephone, existing.rows[0].id]
    );
  } else {
    result = await pool.query(
      `INSERT INTO hotel_config (nom, adresse, latitude, longitude, email, telephone)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [nom, adresse, latitude, longitude, email, telephone]
    );
  }

  res.json(result.rows[0]);
};
