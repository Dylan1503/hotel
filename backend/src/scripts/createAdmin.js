// Creates (or updates) an admin account with a properly hashed password.
// Usage: npm run create-admin -- admin@monhotel.mg "MotDePasseTresSolide!"
import bcrypt from "bcrypt";
import { pool } from "../config/db.js";

const [, , email, password, role = "admin"] = process.argv;

if (!email || !password) {
  console.error("Usage: npm run create-admin -- <email> <mot_de_passe> [role]");
  process.exit(1);
}

if (password.length < 10) {
  console.error("❌ Le mot de passe doit contenir au moins 10 caractères.");
  process.exit(1);
}

async function run() {
  const hash = await bcrypt.hash(password, 12);

  const existing = await pool.query("SELECT id FROM admin WHERE email = $1", [email]);

  if (existing.rows.length > 0) {
    await pool.query(
      "UPDATE admin SET password = $1, role = $2, failed_attempts = 0, locked_until = NULL WHERE email = $3",
      [hash, role, email]
    );
    console.log(`✅ Compte admin existant mis à jour pour ${email}`);
  } else {
    await pool.query(
      "INSERT INTO admin (email, password, role) VALUES ($1, $2, $3)",
      [email, hash, role]
    );
    console.log(`✅ Nouveau compte admin créé pour ${email}`);
  }

  await pool.end();
}

run().catch((err) => {
  console.error("❌ Erreur création admin:", err);
  process.exit(1);
});
