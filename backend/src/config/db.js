import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';
dotenv.config();

export const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'hotel_platform',
    password: process.env.DB_PASSWORD || 'ton_mot_de_passe',
    port: process.env.DB_PORT || 5432,
});

// --- LA MODIFICATION EST ICI ---
pool.on('connect', async (client) => {
    try {
        // Force la session SQL à utiliser l'heure de Madagascar
        await client.query("SET timezone = 'Indian/Antananarivo'");
        console.log('✅ Connecté à PostgreSQL (Fuseau horaire : Madagascar)');
    } catch (err) {
        console.error('❌ Erreur de configuration de la timezone:', err);
    }
});