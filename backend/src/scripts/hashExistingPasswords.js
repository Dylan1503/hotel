// One-off cleanup: hashes any admin password still stored in plain text.
// Safe to re-run — rows already storing a bcrypt hash ($2a$/$2b$/$2y$) are skipped.
import bcrypt from "bcrypt";
import { pool } from "../config/db.js";

async function run() {
  const { rows } = await pool.query("SELECT id, password FROM admin");
  let updated = 0;

  for (const row of rows) {
    if (/^\$2[aby]\$/.test(row.password)) continue; // already hashed

    const hash = await bcrypt.hash(row.password, 12);
    await pool.query("UPDATE admin SET password = $1 WHERE id = $2", [hash, row.id]);
    updated++;
  }

  console.log(`✅ ${updated} mot(s) de passe admin migré(s) vers bcrypt (sur ${rows.length} compte(s)).`);
  await pool.end();
}

run().catch((err) => {
  console.error("❌ Erreur de migration des mots de passe:", err);
  process.exit(1);
});
