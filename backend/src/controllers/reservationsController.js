import { pool } from "../config/db.js";

// ===============================
export const getReservations = async (req, res) => {
  try {
    const { date_debut, date_fin, nom } = req.query;

    let query = `
      SELECT
        r.*,
        c.nom AS chambre,
        c.prix,
        COALESCE(r.montant, c.prix * GREATEST((r.date_fin - r.date_debut), 1)) AS montant
      FROM reservations r
      JOIN chambres c ON r.chambre_id = c.id
      WHERE 1=1
    `;

    let params = [];
    let index = 1;

    // 🔎 Recherche par nom (%ILIKE%)
    if (nom) {
      query += ` AND r.nom_client ILIKE $${index}`;
      params.push(`%${nom}%`);
      index++;
    }

    // 📅 Chevauchement professionnel
    if (date_debut && date_fin) {
      query += `
        AND r.date_debut < $${index + 1}
        AND r.date_fin > $${index}
      `;
      params.push(date_debut, date_fin);
      index += 2;
    }

    query += ` ORDER BY r.date_debut ASC`;

    const result = await pool.query(query, params);

    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// ===============================
// Vérifie les dates/la chambre et calcule le montant figé. Partagé entre
// la création client (en ligne) et la création admin (téléphone/guichet).
async function prepareReservation({ chambre_id, date_debut, date_fin }) {
  const nights = (new Date(date_fin) - new Date(date_debut)) / (1000 * 60 * 60 * 24);
  if (!Number.isFinite(nights) || nights <= 0) {
    const err = new Error("Dates invalides");
    err.status = 400;
    throw err;
  }

  const chambreRes = await pool.query("SELECT prix FROM chambres WHERE id = $1", [chambre_id]);
  const chambre = chambreRes.rows[0];
  if (!chambre) {
    const err = new Error("Chambre introuvable");
    err.status = 404;
    throw err;
  }

  const conflit = await pool.query(`
    SELECT 1 FROM reservations
    WHERE chambre_id = $1
    AND statut = 'validee'
    AND (
      date_debut < $3
      AND date_fin > $2
    )
  `, [chambre_id, date_debut, date_fin]);

  if (conflit.rows.length > 0) {
    const err = new Error("Chambre déjà réservée entre ces dates");
    err.status = 400;
    throw err;
  }

  // Le montant est calculé et figé ici, côté serveur, à partir du prix
  // actuel de la chambre : il ne changera plus même si le prix de la
  // chambre évolue ensuite, et le client ne peut jamais l'influencer.
  return Math.round(chambre.prix * nights);
}

// ===============================
export const addReservation = async (req, res) => {
  const {
    chambre_id,
    nom_client,
    email_client,
    telephone_client,
    date_debut,
    date_fin,
  } = req.body;

  try {
    const montant = await prepareReservation({ chambre_id, date_debut, date_fin });

    const result = await pool.query(`
      INSERT INTO reservations
      (chambre_id, nom_client, email_client, telephone_client, date_debut, date_fin, statut, montant, payment_status)
      VALUES ($1,$2,$3,$4,$5,$6,'en_attente',$7,'non_paye')
      RETURNING *
    `, [
      chambre_id,
      nom_client,
      email_client || null,
      telephone_client,
      date_debut,
      date_fin,
      montant,
    ]);

    res.json(result.rows[0]);

  } catch (error) {
    if (error.status) return res.status(error.status).json({ message: error.message });
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// ===============================
// Création d'une réservation par l'admin (réservation par téléphone, au
// guichet...) : confirmée directement ('validee'), pas de paiement en
// ligne à attendre. L'admin choisit si le client a déjà payé ou non.
export const addReservationAdmin = async (req, res) => {
  const {
    chambre_id,
    nom_client,
    email_client,
    telephone_client,
    date_debut,
    date_fin,
    payment_status,
  } = req.body;

  try {
    const montant = await prepareReservation({ chambre_id, date_debut, date_fin });

    const result = await pool.query(`
      INSERT INTO reservations
      (chambre_id, nom_client, email_client, telephone_client, date_debut, date_fin, statut, montant, payment_status)
      VALUES ($1,$2,$3,$4,$5,$6,'validee',$7,$8)
      RETURNING *
    `, [
      chambre_id,
      nom_client,
      email_client || null,
      telephone_client,
      date_debut,
      date_fin,
      montant,
      payment_status || 'non_paye',
    ]);

    res.json(result.rows[0]);

  } catch (error) {
    if (error.status) return res.status(error.status).json({ message: error.message });
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// ===============================
export const validerReservation = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query(
      "UPDATE reservations SET statut='validee' WHERE id=$1",
      [id]
    );
    res.json({ message: "Réservation validée" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// ===============================
export const annulerReservation = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query(
      "UPDATE reservations SET statut='annulee' WHERE id=$1",
      [id]
    );
    res.json({ message: "Réservation annulée" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// ===============================
export const deleteReservation = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM reservations WHERE id=$1", [id]);
    res.json({ message: "Réservation supprimée" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// ===============================
export const updateReservation = async (req, res) => {
  const { id } = req.params;
  const { date_debut, date_fin } = req.body;
  try {
    await pool.query(
      "UPDATE reservations SET date_debut=$1, date_fin=$2 WHERE id=$3",
      [date_debut, date_fin, id]
    );
    res.json({ message: "Réservation modifiée" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
