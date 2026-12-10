import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import NavbarAdmin from "../components/navbarAdmin";
import { useHotelConfig } from "../context/HotelConfigContext";
import { updateHotelConfig } from "../services/hotelService";

const Parametres = () => {
  const { config, refresh } = useHotelConfig();
  const [form, setForm] = useState(config);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setForm(config);
  }, [config]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsSubmitting(true);
    try {
      await updateHotelConfig({
        ...form,
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
      });
      await refresh();
      setSuccess("Informations mises à jour. Elles apparaissent désormais sur le site public.");
    } catch (err) {
      setError(err.message || "Impossible de mettre à jour les informations");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2C2825] to-[#3A3530] text-[#E5DCD3] antialiased">
      <NavbarAdmin />

      <main className="relative container mx-auto px-4 md:px-8 py-8 md:py-12 max-w-2xl z-10">
        <div className="mb-8 md:mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 bg-[#D4B595] rounded-full animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4B595] font-medium">Établissement</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif italic text-[#E5DCD3]">Paramètres de l'hôtel</h2>
          <p className="text-[10px] uppercase tracking-widest text-[#E5DCD3]/40 mt-3">
            Ces informations s'affichent sur la page d'accueil, le pied de page et la page de localisation.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#2C2825]/80 backdrop-blur-md rounded-3xl border border-[#D4B595]/20 shadow-2xl p-6 md:p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold">Nom de l'hôtel</label>
              <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                <input name="nom" value={form.nom || ""} onChange={handleChange} required className="w-full bg-transparent outline-none text-sm text-[#E5DCD3]" />
              </div>
            </div>

            <div>
              <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold">Adresse</label>
              <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                <input name="adresse" value={form.adresse || ""} onChange={handleChange} required className="w-full bg-transparent outline-none text-sm text-[#E5DCD3]" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold">Latitude</label>
                <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                  <input name="latitude" type="number" step="any" value={form.latitude ?? ""} onChange={handleChange} required className="w-full bg-transparent outline-none text-sm text-[#E5DCD3]" />
                </div>
              </div>
              <div>
                <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold">Longitude</label>
                <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                  <input name="longitude" type="number" step="any" value={form.longitude ?? ""} onChange={handleChange} required className="w-full bg-transparent outline-none text-sm text-[#E5DCD3]" />
                </div>
              </div>
            </div>
            <p className="text-[8px] uppercase tracking-widest text-[#E5DCD3]/30">
              Trouvez vos coordonnées GPS sur Google Maps : clic droit sur l'emplacement → copier les coordonnées.
            </p>

            <div>
              <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold">Email de contact</label>
              <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                <input name="email" type="email" value={form.email || ""} onChange={handleChange} className="w-full bg-transparent outline-none text-sm text-[#E5DCD3]" />
              </div>
            </div>

            <div>
              <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold">Téléphone</label>
              <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                <input name="telephone" value={form.telephone || ""} onChange={handleChange} className="w-full bg-transparent outline-none text-sm text-[#E5DCD3]" />
              </div>
            </div>

            {error && (
              <p className="text-red-400 text-[10px] uppercase tracking-widest bg-red-500/10 p-4 rounded-xl border-l-4 border-red-400">{error}</p>
            )}
            {success && (
              <p className="text-green-400 text-[10px] uppercase tracking-widest bg-green-500/10 p-4 rounded-xl border-l-4 border-green-400">{success}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-5 bg-[#D4B595] text-[#2C2825] text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#E5DCD3] transition-all duration-500 rounded-xl shadow-lg disabled:bg-[#2C2825]/20"
            >
              {isSubmitting ? "Enregistrement..." : "Enregistrer"}
            </button>
          </form>
        </motion.div>
      </main>
    </div>
  );
};

export default Parametres;
