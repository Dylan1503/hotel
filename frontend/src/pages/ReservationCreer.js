import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import NavbarAdmin from "../components/navbarAdmin";
import { createReservationAdmin } from "../services/reservationService";
import { getChambres } from "../services/chambresService";

const ReservationCreer = () => {
  const navigate = useNavigate();
  const [chambres, setChambres] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    chambre_id: "",
    nom_client: "",
    email_client: "",
    telephone_client: "",
    date_debut: "",
    date_fin: "",
    payment_status: "non_paye",
  });

  useEffect(() => {
    getChambres().then(setChambres).catch(() => setChambres([]));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const chambreSelectionnee = chambres.find((c) => String(c.id) === String(form.chambre_id));
  const nuits =
    form.date_debut && form.date_fin
      ? Math.ceil((new Date(form.date_fin) - new Date(form.date_debut)) / (1000 * 60 * 60 * 24))
      : 0;
  const total = chambreSelectionnee && nuits > 0 ? nuits * Number(chambreSelectionnee.prix) : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (nuits <= 0) {
      setError("Les dates de séjour sont invalides.");
      return;
    }

    setIsSubmitting(true);
    try {
      await createReservationAdmin({
        ...form,
        chambre_id: Number(form.chambre_id),
        email_client: form.email_client || null,
      });
      navigate("/admin/reservations");
    } catch (err) {
      setError(err.message || "Impossible de créer la réservation.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2C2825] to-[#3A3530] text-[#E5DCD3] antialiased">
      <NavbarAdmin />

      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#D4B595]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-[#8B7355]/5 rounded-full blur-3xl"></div>
      </div>

      <main className="relative container mx-auto px-4 md:px-8 py-8 md:py-12 max-w-3xl z-10">
        <motion.button
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          onClick={() => navigate("/admin/reservations")}
          className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#E5DCD3]/40 hover:text-[#D4B595] transition-all mb-8 md:mb-10"
        >
          <span className="text-lg transition-transform group-hover:-translate-x-1">←</span>
          Annuler et retourner
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 md:mb-10"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 bg-[#D4B595] rounded-full animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4B595] font-medium">
              Réservation manuelle
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif italic text-[#E5DCD3]">
            Nouveau Séjour
          </h2>
          <p className="text-[10px] text-[#E5DCD3]/40 mt-3 uppercase tracking-widest">
            Réservation par téléphone ou au guichet — confirmée immédiatement
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#2C2825]/80 backdrop-blur-md rounded-3xl border border-[#D4B595]/20 shadow-2xl p-6 md:p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
            {/* Chambre */}
            <div className="group">
              <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold group-focus-within:text-[#D4B595]">
                Chambre
              </label>
              <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                <select
                  name="chambre_id"
                  value={form.chambre_id}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent outline-none text-sm text-[#E5DCD3] cursor-pointer"
                >
                  <option value="" className="bg-[#3A3530]">Sélectionner une chambre...</option>
                  {chambres.map((c) => (
                    <option key={c.id} value={c.id} className="bg-[#3A3530]">
                      {c.nom} — {Number(c.prix).toLocaleString()} Ar/nuit
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Nom / Téléphone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="group">
                <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold group-focus-within:text-[#D4B595]">
                  Nom du client
                </label>
                <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                  <input
                    name="nom_client"
                    placeholder="ex: Jean Dupont"
                    value={form.nom_client}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent outline-none text-sm text-[#E5DCD3] placeholder:text-[#E5DCD3]/30"
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold group-focus-within:text-[#D4B595]">
                  Téléphone
                </label>
                <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                  <input
                    name="telephone_client"
                    placeholder="+261 00 000 00"
                    value={form.telephone_client}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent outline-none text-sm text-[#E5DCD3] placeholder:text-[#E5DCD3]/30"
                  />
                </div>
              </div>
            </div>

            {/* Email optionnel */}
            <div className="group">
              <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold group-focus-within:text-[#D4B595]">
                Email <span className="text-[#E5DCD3]/30 font-normal">(optionnel)</span>
              </label>
              <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                <input
                  name="email_client"
                  type="email"
                  placeholder="client@email.com"
                  value={form.email_client}
                  onChange={handleChange}
                  className="w-full bg-transparent outline-none text-sm text-[#E5DCD3] placeholder:text-[#E5DCD3]/30"
                />
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="group">
                <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold group-focus-within:text-[#D4B595]">
                  Date d'arrivée
                </label>
                <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                  <input
                    type="date"
                    name="date_debut"
                    value={form.date_debut}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent outline-none text-sm font-serif italic text-[#E5DCD3] [color-scheme:dark]"
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold group-focus-within:text-[#D4B595]">
                  Date de départ
                </label>
                <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                  <input
                    type="date"
                    name="date_fin"
                    value={form.date_fin}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent outline-none text-sm font-serif italic text-[#E5DCD3] [color-scheme:dark]"
                  />
                </div>
              </div>
            </div>

            {/* Statut de paiement */}
            <div className="group">
              <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold group-focus-within:text-[#D4B595]">
                Paiement
              </label>
              <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                <select
                  name="payment_status"
                  value={form.payment_status}
                  onChange={handleChange}
                  className="w-full bg-transparent outline-none text-sm text-[#E5DCD3] cursor-pointer"
                >
                  <option value="non_paye" className="bg-[#3A3530]">Non payé (à régler plus tard)</option>
                  <option value="paye" className="bg-[#3A3530]">Déjà payé (espèces, sur place...)</option>
                </select>
              </div>
            </div>

            {/* Résumé */}
            {chambreSelectionnee && (
              <div className="bg-[#3A3530]/50 rounded-xl p-4 border border-[#D4B595]/10 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#E5DCD3]/60">Nombre de nuits</span>
                  <span className="font-serif text-[#D4B595]">{nuits > 0 ? nuits : "-"} nuits</span>
                </div>
                <div className="flex justify-between items-center text-xs pt-2 border-t border-[#D4B595]/10">
                  <span className="text-[#E5DCD3]/60 uppercase tracking-widest text-[9px] font-bold">Total</span>
                  <span className="font-serif text-[#D4B595] text-lg">{total.toLocaleString()} Ar</span>
                </div>
              </div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-500/10 text-red-400 text-[10px] uppercase tracking-widest p-4 text-center rounded-xl border border-red-500/20"
              >
                {error}
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="w-full py-5 bg-[#D4B595] text-[#2C2825] text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#E5DCD3] transition-all duration-500 rounded-xl shadow-lg disabled:bg-[#2C2825]/20 disabled:hover:bg-[#2C2825]/20"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-[#2C2825] border-t-transparent rounded-full animate-spin"></span>
                  Création...
                </span>
              ) : (
                "Créer et confirmer la réservation"
              )}
            </motion.button>
          </form>
        </motion.div>

        <p className="text-center mt-8 text-[6px] uppercase tracking-widest text-[#E5DCD3]/20">
          ✦ Réservation sécurisée - Clos des Rêves Administration ✦
        </p>
      </main>
    </div>
  );
};

export default ReservationCreer;
