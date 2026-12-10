import React, { useState } from "react";
import { motion } from "framer-motion";
import NavbarAdmin from "../components/navbarAdmin";
import { changePassword } from "../services/adminService";

const ChangerMotDePasse = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword !== confirmPassword) {
      setError("Les deux mots de passe ne correspondent pas");
      return;
    }
    if (newPassword.length < 10) {
      setError("Le nouveau mot de passe doit contenir au moins 10 caractères");
      return;
    }

    setIsSubmitting(true);
    try {
      await changePassword(currentPassword, newPassword);
      setSuccess("Mot de passe mis à jour avec succès");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message || "Impossible de changer le mot de passe");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2C2825] to-[#3A3530] text-[#E5DCD3] antialiased">
      <NavbarAdmin />

      <main className="relative container mx-auto px-4 md:px-8 py-8 md:py-12 max-w-xl z-10">
        <div className="mb-8 md:mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 bg-[#D4B595] rounded-full animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4B595] font-medium">Sécurité</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif italic text-[#E5DCD3]">Mot de passe</h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#2C2825]/80 backdrop-blur-md rounded-3xl border border-[#D4B595]/20 shadow-2xl p-6 md:p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold">
                Mot de passe actuel
              </label>
              <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  className="w-full bg-transparent outline-none text-sm text-[#E5DCD3]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold">
                Nouveau mot de passe
              </label>
              <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={10}
                  className="w-full bg-transparent outline-none text-sm text-[#E5DCD3]"
                />
              </div>
              <p className="text-[8px] uppercase tracking-widest text-[#E5DCD3]/30 mt-2">Au moins 10 caractères</p>
            </div>

            <div>
              <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold">
                Confirmer le nouveau mot de passe
              </label>
              <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full bg-transparent outline-none text-sm text-[#E5DCD3]"
                />
              </div>
            </div>

            {error && (
              <p className="text-red-400 text-[10px] uppercase tracking-widest bg-red-500/10 p-4 rounded-xl border-l-4 border-red-400">
                {error}
              </p>
            )}
            {success && (
              <p className="text-green-400 text-[10px] uppercase tracking-widest bg-green-500/10 p-4 rounded-xl border-l-4 border-green-400">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-5 bg-[#D4B595] text-[#2C2825] text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#E5DCD3] transition-all duration-500 rounded-xl shadow-lg disabled:bg-[#2C2825]/20"
            >
              {isSubmitting ? "Mise à jour..." : "Mettre à jour le mot de passe"}
            </button>
          </form>
        </motion.div>
      </main>
    </div>
  );
};

export default ChangerMotDePasse;
