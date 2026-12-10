import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { getReservations, updateReservation } from "../services/reservationService";
import NavbarAdmin from "../components/navbarAdmin";

export default function ReservationModifier() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [reservation, setReservation] = useState(null);
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadReservation = async () => {
    try {
      const data = await getReservations();
      const res = data.find(r => r.id === parseInt(id));
      if (!res) {
        setError("Réservation introuvable");
        return;
      }

      setReservation(res);

      const formatDate = (d) => {
        const date = new Date(d);
        return date.toISOString().split('T')[0];
      };

      setDateDebut(formatDate(res.date_debut));
      setDateFin(formatDate(res.date_fin));

    } catch (err) {
      setError("Erreur lors de la récupération des données");
    }
  };

  useEffect(() => {
    loadReservation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      await updateReservation(id, { date_debut: dateDebut, date_fin: dateFin });
      navigate("/admin/reservations");
    } catch (err) {
      setError("Impossible de mettre à jour le séjour.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!reservation && !error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#2C2825] to-[#3A3530] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-[#D4B595]/20 border-t-[#D4B595] rounded-full animate-spin mb-4 mx-auto"></div>
          <p className="text-[10px] uppercase tracking-widest text-[#E5DCD3]/40 animate-pulse">
            Synchronisation...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2C2825] to-[#3A3530] text-[#E5DCD3] antialiased">
      <NavbarAdmin />

      {/* Motif de fond subtil */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#D4B595]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-[#8B7355]/5 rounded-full blur-3xl"></div>
      </div>

      <main className="relative container mx-auto px-4 md:px-8 py-8 md:py-12 max-w-2xl z-10">
        {/* Bouton Retour */}
        <motion.button 
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          onClick={() => navigate("/admin/reservations")}
          className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#E5DCD3]/40 hover:text-[#D4B595] transition-all mb-8 md:mb-12"
        >
          <span className="text-lg transition-transform group-hover:-translate-x-1">←</span> 
          Retour au planning
        </motion.button>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#2C2825]/80 backdrop-blur-md rounded-3xl border border-[#D4B595]/20 shadow-2xl overflow-hidden"
        >
          {/* En-tête avec dégradé */}
          <div className="bg-gradient-to-r from-[#D4B595]/10 to-transparent p-8 border-b border-[#D4B595]/20">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 bg-[#D4B595] rounded-full animate-pulse"></span>
              <span className="text-[9px] uppercase tracking-[0.4em] text-[#D4B595]/80">Modification</span>
            </div>
            <h2 className="text-3xl font-serif italic text-[#E5DCD3] mb-2">Détails du Séjour</h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-[8px] uppercase tracking-widest text-[#D4B595]/60">Référence</span>
              <span className="text-[10px] font-mono bg-[#3A3530] px-3 py-1 rounded-full border border-[#D4B595]/20">
                #RES-{id}
              </span>
            </div>
          </div>

          <div className="p-8">
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-500/10 text-red-400 text-[10px] uppercase tracking-widest p-4 mb-8 text-center rounded-xl border border-red-500/20"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Infos Client (Lecture seule) */}
              <div className="bg-[#3A3530] rounded-xl p-6 border border-[#D4B595]/10">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <p className="text-[8px] uppercase tracking-widest text-[#D4B595]/60 font-bold">Client</p>
                    <p className="text-base font-serif text-[#E5DCD3]">{reservation?.nom_client}</p>
                  </div>
                  <div className="space-y-2 text-right">
                    <p className="text-[8px] uppercase tracking-widest text-[#D4B595]/60 font-bold">Unité</p>
                    <p className="text-base font-serif text-[#D4B595]">{reservation?.chambre}</p>
                  </div>
                </div>
              </div>

              {/* Dates Modifiables */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group">
                  <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold group-focus-within:text-[#D4B595]">
                    Date d'arrivée
                  </label>
                  <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                    <input
                      type="date"
                      value={dateDebut}
                      onChange={(e) => setDateDebut(e.target.value)}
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
                      value={dateFin}
                      onChange={(e) => setDateFin(e.target.value)}
                      className="w-full bg-transparent outline-none text-sm font-serif italic text-[#E5DCD3] [color-scheme:dark]"
                    />
                  </div>
                </div>
              </div>

              {/* Résumé rapide */}
              <div className="bg-[#3A3530]/50 rounded-xl p-4 border border-[#D4B595]/10">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#E5DCD3]/60">Nombre de nuits</span>
                  <span className="font-serif text-[#D4B595]">
                    {dateDebut && dateFin ? 
                      Math.ceil((new Date(dateFin) - new Date(dateDebut)) / (1000 * 60 * 60 * 24)) 
                      : '-'} nuits
                  </span>
                </div>
              </div>

              <div className="pt-6 space-y-4">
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
                      Mise à jour...
                    </span>
                  ) : (
                    "Enregistrer les modifications"
                  )}
                </motion.button>
                
                <p className="text-center text-[7px] text-[#E5DCD3]/30 uppercase tracking-tighter">
                  ✦ La modification des dates peut influencer la disponibilité des chambres ✦
                </p>
              </div>
            </form>
          </div>

          {/* Pied de carte avec montant */}
          <div className="bg-[#3A3530] px-8 py-4 border-t border-[#D4B595]/20 flex justify-between items-center">
            <span className="text-[8px] uppercase tracking-widest text-[#E5DCD3]/40">Montant initial</span>
            <span className="font-serif text-[#D4B595] text-lg">{Number(reservation?.montant || 0).toLocaleString()} Ar</span>
          </div>
        </motion.div>

        {/* Note de discrétion */}
        <p className="text-center mt-6 text-[6px] uppercase tracking-widest text-[#E5DCD3]/20">
          ✦ Modification sécurisée - Clos des Rêves Administration ✦
        </p>
      </main>

      <style>{`
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(1);
          opacity: 0.5;
          cursor: pointer;
        }
        input[type="date"]::-webkit-calendar-picker-indicator:hover {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}