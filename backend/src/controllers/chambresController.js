import { pool } from "../config/db.js";

// ===============================
// GET chambres avec leur galerie
// ===============================
export const getChambres = async (req, res) => {
  try {
    const { date_debut, date_fin } = req.query;

    // On utilise ARRAY_AGG pour récupérer toutes les URLs de la galerie dans un tableau
    let query = `
      SELECT 
        c.*,
        ARRAY_AGG(ci.url_photo) FILTER (WHERE ci.url_photo IS NOT NULL) as galerie,
        NOT EXISTS (
          SELECT 1 
          FROM reservations r
          WHERE r.chambre_id = c.id
          AND r.statut = 'validee'
          AND CURRENT_DATE >= r.date_debut
          AND CURRENT_DATE < r.date_fin
        ) AS disponible_aujourdhui
      FROM chambres c
      LEFT JOIN chambre_images ci ON c.id = ci.chambre_id
    `;

    let values = [];

    if (date_debut && date_fin) {
      query += `
        WHERE NOT EXISTS (
          SELECT 1
          FROM reservations r
          WHERE r.chambre_id = c.id
          AND r.statut = 'validee'
          AND r.date_debut < $2::date
          AND r.date_fin > $1::date
        )
      `;
      values = [date_debut, date_fin];
    }

    query += ` GROUP BY c.id ORDER BY c.id DESC`;

    const result = await pool.query(query, values);
    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// ===============================
// GET chambre par ID (avec galerie)
// ===============================
export const getChambreById = async (req, res) => {
  const { id } = req.params;
  try {
    const query = `
      SELECT c.*, ARRAY_AGG(ci.url_photo) FILTER (WHERE ci.url_photo IS NOT NULL) as galerie
      FROM chambres c
      LEFT JOIN chambre_images ci ON c.id = ci.chambre_id
      WHERE c.id = $1
      GROUP BY c.id
    `;
    const result = await pool.query(query, [id]);
    
    if (!result.rows.length) return res.status(404).json({ message: "Chambre introuvable" });
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// ===============================
// AJOUTER (avec Transaction pour la Galerie)
// ===============================
export const addChambre = async (req, res) => {
  const { nom, type, prix, description, images } = req.body; // 'images' est le tableau envoyé par ton nouveau formulaire
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // 1. Insertion de la chambre (on peut garder la colonne 'image' pour la miniature principale si tu veux, ici j'utilise la 1ère du tableau)
    const photoPrincipale = images && images.length > 0 ? images[0] : null;
    
    const chambreRes = await client.query(
      "INSERT INTO chambres (nom, type, prix, image, description) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [nom, type, prix, photoPrincipale, description]
    );

    const chambreId = chambreRes.rows[0].id;

    // 2. Insertion de la galerie dans la table chambre_images
    if (images && images.length > 0) {
      const imageQueries = images.map(url => {
        return client.query("INSERT INTO chambre_images (chambre_id, url_photo) VALUES ($1, $2)", [chambreId, url]);
      });
      await Promise.all(imageQueries);
    }

    await client.query('COMMIT');
    res.json(chambreRes.rows[0]);

  } catch (error) {
    await client.query('ROLLBACK');
    console.error(error);
    res.status(500).json({ message: "Erreur lors de l'ajout" });
  } finally {
    client.release();
  }
};

// ===============================
// MODIFIER
// ===============================
export const updateChambre = async (req, res) => {
  const { id } = req.params;
  const { nom, type, prix, image, description } = req.body;
  try {
    await pool.query(
      "UPDATE chambres SET nom=$1, type=$2, prix=$3, image=$4, description=$5 WHERE id=$6",
      [nom, type, prix, image, description, id]
    );
    res.json({ message: "Chambre modifiée" });
  } catch (error) {
    res.status(500).json({ message: "Erreur modification" });
  }
};

// ===============================
// SUPPRIMER (Les images seront supprimées automatiquement via CASCADE)
// ===============================
export const deleteChambre = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM chambres WHERE id=$1", [id]);
    res.json({ message: "Chambre supprimée" });
  } catch (error) {
    res.status(500).json({ message: "Erreur suppression" });
  }
};