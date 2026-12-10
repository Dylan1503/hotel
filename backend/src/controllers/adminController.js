import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../config/db.js";

const MAX_ATTEMPTS = 5;
const LOCK_DURATION_MS = 15 * 60 * 1000;

// ============================================================
// 1. LOGIN ADMIN
// ============================================================
export const loginAdmin = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: "Email et mot de passe requis" });
    }

    try {
        const result = await pool.query("SELECT * FROM admin WHERE email = $1", [email]);
        const admin = result.rows[0];

        // Réponse volontairement identique, que l'email existe ou non,
        // pour ne pas permettre à un attaquant de deviner les comptes existants.
        const genericError = () => res.status(401).json({ success: false, message: "Identifiants incorrects" });

        if (!admin) {
            return genericError();
        }

        if (admin.locked_until && new Date(admin.locked_until) > new Date()) {
            const minutes = Math.ceil((new Date(admin.locked_until) - new Date()) / 60000);
            return res.status(423).json({
                success: false,
                message: `Compte temporairement verrouillé. Réessayez dans ${minutes} minute(s).`,
            });
        }

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            const attempts = (admin.failed_attempts || 0) + 1;
            const shouldLock = attempts >= MAX_ATTEMPTS;

            await pool.query(
                "UPDATE admin SET failed_attempts = $1, locked_until = $2 WHERE id = $3",
                [shouldLock ? 0 : attempts, shouldLock ? new Date(Date.now() + LOCK_DURATION_MS) : null, admin.id]
            );

            return genericError();
        }

        await pool.query(
            "UPDATE admin SET failed_attempts = 0, locked_until = NULL, last_login_at = NOW() WHERE id = $1",
            [admin.id]
        );

        const token = jwt.sign(
            { id: admin.id, email: admin.email, role: admin.role || "admin" },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
        );

        return res.json({
            success: true,
            token,
            admin: { email: admin.email, role: admin.role || "admin" },
        });

    } catch (error) {
        console.error("🔥 Erreur Login:", error.message);
        res.status(500).json({ success: false, message: "Erreur serveur" });
    }
};

// ============================================================
// 2. CHANGER SON PROPRE MOT DE PASSE (admin déjà authentifié)
// ============================================================
export const changePassword = async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const adminId = req.admin.id;

    try {
        const result = await pool.query("SELECT * FROM admin WHERE id = $1", [adminId]);
        const admin = result.rows[0];

        if (!admin) {
            return res.status(404).json({ success: false, message: "Compte introuvable" });
        }

        const isMatch = await bcrypt.compare(currentPassword, admin.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Mot de passe actuel incorrect" });
        }

        const newHash = await bcrypt.hash(newPassword, 12);
        await pool.query("UPDATE admin SET password = $1 WHERE id = $2", [newHash, adminId]);

        res.json({ success: true, message: "Mot de passe mis à jour" });
    } catch (error) {
        console.error("🔥 Erreur changement mot de passe:", error.message);
        res.status(500).json({ success: false, message: "Erreur serveur" });
    }
};

// ============================================================
// 3. RÉCUPÉRER TOUTES LES RÉSERVATIONS
// ============================================================
export const getAllReservations = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM reservations ORDER BY created_at DESC");
        res.json(result.rows);
    } catch (error) {
        console.error("🔥 Erreur récupération réservations:", error.message);
        res.status(500).json({ message: "Erreur récupération" });
    }
};

// ============================================================
// 3. VALIDER UNE RÉSERVATION
// ============================================================
export const validateReservation = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query("UPDATE reservations SET statut = $1 WHERE id = $2", ["validee", id]);
        res.json({ success: true, message: "Réservation validée" });
    } catch (error) {
        console.error("🔥 Erreur validation:", error.message);
        res.status(500).json({ message: "Erreur validation" });
    }
};

// ============================================================
// 4. ANNULER UNE RÉSERVATION
// ============================================================
export const annulerReservation = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query("UPDATE reservations SET statut = $1 WHERE id = $2", ["annulee", id]);
        res.json({ success: true, message: "Réservation annulée" });
    } catch (error) {
        console.error("🔥 Erreur annulation:", error.message);
        res.status(500).json({ message: "Erreur annulation" });
    }
};

// ============================================================
// 5. SUPPRIMER UNE RÉSERVATION
// ============================================================
export const deleteReservation = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query("DELETE FROM reservations WHERE id = $1", [id]);
        res.json({ success: true, message: "Réservation supprimée" });
    } catch (error) {
        console.error("🔥 Erreur suppression:", error.message);
        res.status(500).json({ message: "Erreur suppression" });
    }
};
