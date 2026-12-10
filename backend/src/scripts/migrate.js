import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { pool } from "../config/db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const migrationsDir = path.join(__dirname, "..", "..", "sql", "migrations");

async function migrate() {
  const files = fs.readdirSync(migrationsDir).filter((f) => f.endsWith(".sql")).sort();

  for (const file of files) {
    const sql = fs.readFileSync(path.join(migrationsDir, file), "utf8");
    console.log(`→ Exécution de ${file} ...`);
    await pool.query(sql);
    console.log(`✅ ${file} appliqué`);
  }

  console.log("🎉 Toutes les migrations ont été appliquées.");
  await pool.end();
}

migrate().catch((err) => {
  console.error("❌ Erreur de migration:", err);
  process.exit(1);
});
