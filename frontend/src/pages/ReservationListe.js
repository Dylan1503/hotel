import { useEffect, useState } from "react";
import {
  getReservations,
  validerReservation,
  annulerReservation,
  deleteReservation,
} from "../services/reservationService";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import NavbarAdmin from "../components/navbarAdmin";

export default function ReservationListe() {
  const [reservations, setReservations] = useState([]);
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [nomRecherche, setNomRecherche] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const loadReservations = async () => {
    setIsLoading(true);
    try {
      const data = await getReservations(dateDebut, dateFin, nomRecherche);
      setReservations(data);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadReservations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleStatusAction = async (action, id) => {
    if (action === "valider") await validerReservation(id);
    if (action === "annuler") await annulerReservation(id);
    loadReservations();
  };

  const handleSupprimer = async (id) => {
    if (!window.confirm("Supprimer définitivement cette réservation ?")) return;
    await deleteReservation(id);
    loadReservations();
  };

  const handleReset = () => {
    setDateDebut("");
    setDateFin("");
    setNomRecherche("");
    setTimeout(loadReservations, 10);
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "validee": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "annulee": return "bg-red-500/20 text-red-400 border-red-500/30";
      default: return "bg-amber-500/20 text-amber-400 border-amber-500/30";
    }
  };

  const getPaymentStyle = (status) => {
    switch (status) {
      case "paye": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "echoue": return "bg-red-500/20 text-red-400 border-red-500/30";
      default: return "bg-amber-500/20 text-amber-400 border-amber-500/30";
    }
  };

  const paymentLabel = (status) => {
    switch (status) {
      case "paye": return "Payé";
      case "echoue": return "Échoué";
      default: return "Non payé";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2C2825] to-[#3A3530] text-[#E5DCD3] antialiased">
      <NavbarAdmin />
      
      {/* Motif de fond subtil */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#D4B595]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-[#8B7355]/5 rounded-full blur-3xl"></div>
      </div>

      <main className="relative container mx-auto px-4 md:px-8 py-8 md:py-12 max-w-7xl z-10">
        {/* En-tête */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 md:mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-[#D4B595] rounded-full animate-pulse"></span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4B595] font-medium">
                Planning
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif italic text-[#E5DCD3]">
              Réservations Clients
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Compteur */}
            <div className="bg-[#2C2825]/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-[#D4B595]/20">
              <p className="text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-1">Total réservations</p>
              <p className="text-2xl font-serif text-[#E5DCD3]">{reservations.length}</p>
            </div>

            <button
              onClick={() => navigate("/admin/reservations/nouvelle")}
              className="h-full px-6 py-3 bg-[#D4B595] text-[#2C2825] text-[10px] uppercase tracking-[0.3em] font-bold rounded-2xl hover:bg-[#E5DCD3] transition-all shadow-lg whitespace-nowrap"
            >
              + Nouvelle réservation
            </button>
          </div>
        </div>

        {/* 🔎 Zone de Filtres Senior */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#2C2825]/80 backdrop-blur-md rounded-2xl p-6 mb-8 border border-[#D4B595]/20 shadow-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="md:col-span-1">
              <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold">Nom du client</label>
              <input
                type="text"
                placeholder="Rechercher..."
                value={nomRecherche}
                onChange={(e) => setNomRecherche(e.target.value)}
                className="w-full bg-[#3A3530] border border-[#D4B595]/20 rounded-lg px-4 py-3 outline-none focus:border-[#D4B595] transition-colors text-sm text-[#E5DCD3] placeholder:text-[#E5DCD3]/30"
              />
            </div>

            <div className="md:col-span-2">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold">Arrivée</label>
                  <input
                    type="date"
                    value={dateDebut}
                    onChange={(e) => setDateDebut(e.target.value)}
                    className="w-full bg-[#3A3530] border border-[#D4B595]/20 rounded-lg px-4 py-3 outline-none focus:border-[#D4B595] transition-colors text-sm text-[#E5DCD3] [color-scheme:dark]"
                  />
                </div>
                <div>
                  <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold">Départ</label>
                  <input
                    type="date"
                    value={dateFin}
                    onChange={(e) => setDateFin(e.target.value)}
                    className="w-full bg-[#3A3530] border border-[#D4B595]/20 rounded-lg px-4 py-3 outline-none focus:border-[#D4B595] transition-colors text-sm text-[#E5DCD3] [color-scheme:dark]"
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-1">
              <div className="flex gap-2">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={loadReservations}
                  className="flex-1 bg-[#D4B595] text-[#2C2825] px-4 py-3 text-[9px] uppercase tracking-widest font-bold rounded-lg hover:bg-[#E5DCD3] transition-all"
                >
                  Filtrer
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleReset}
                  className="flex-1 border border-[#D4B595]/30 text-[#E5DCD3]/60 px-4 py-3 text-[9px] uppercase tracking-widest rounded-lg hover:border-[#D4B595] hover:text-[#E5DCD3] transition-all"
                >
                  Reset
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tableau */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#2C2825]/80 backdrop-blur-md rounded-2xl border border-[#D4B595]/20 shadow-xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#3A3530] border-b border-[#D4B595]/20">
                  <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-[#D4B595]/60 font-bold">Client & Chambre</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-[#D4B595]/60 font-bold">Période</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-[#D4B595]/60 font-bold">Total</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-[#D4B595]/60 font-bold">Statut</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-[#D4B595]/60 font-bold">Paiement</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-[#D4B595]/60 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4B595]/10">
                {isLoading ? (
                  <tr>
                    <td colSpan="6" className="py-20 text-center">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 border-2 border-[#D4B595]/20 border-t-[#D4B595] rounded-full animate-spin mb-4"></div>
                        <p className="text-[10px] uppercase tracking-widest text-[#E5DCD3]/40 animate-pulse">
                          Chargement du registre...
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : reservations.map((r, index) => (
                  <motion.tr 
                    key={r.id} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-[#3A3530] transition-colors group"
                  >
                    <td className="px-6 py-5">
                      <p className="text-sm font-medium text-[#E5DCD3]">{r.nom_client}</p>
                      <p className="text-[9px] text-[#E5DCD3]/40 uppercase tracking-tighter">{r.chambre}</p>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-serif italic text-[#E5DCD3]/80">{r.date_debut}</span>
                        <span className="text-[#D4B595]/40 text-xs">→</span>
                        <span className="text-xs font-serif italic text-[#E5DCD3]/80">{r.date_fin}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="font-serif text-[#D4B595]">{Number(r.montant || 0).toLocaleString()} Ar</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1.5 rounded-full border text-[8px] uppercase tracking-widest font-bold ${getStatusStyle(r.statut)}`}>
                        {r.statut.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1.5 rounded-full border text-[8px] uppercase tracking-widest font-bold ${getPaymentStyle(r.payment_status)}`}>
                        {paymentLabel(r.payment_status)}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
                        {r.statut === "en_attente" && (
                          <button 
                            onClick={() => handleStatusAction("valider", r.id)} 
                            className="text-[8px] uppercase tracking-widest text-green-400 hover:text-green-300 bg-green-500/10 px-2 py-1 rounded-lg transition-colors"
                          >
                            ✓
                          </button>
                        )}
                        {r.statut !== "annulee" && (
                          <button 
                            onClick={() => handleStatusAction("annuler", r.id)} 
                            className="text-[8px] uppercase tracking-widest text-amber-400 hover:text-amber-300 bg-amber-500/10 px-2 py-1 rounded-lg transition-colors"
                          >
                            ✕
                          </button>
                        )}
                        <button 
                          onClick={() => navigate(`/admin/reservations/modifier/${r.id}`)} 
                          className="text-[8px] uppercase tracking-widest text-[#D4B595] hover:text-[#E5DCD3] bg-[#D4B595]/10 px-2 py-1 rounded-lg transition-colors"
                        >
                          ✎
                        </button>
                        <button 
                          onClick={() => handleSupprimer(r.id)} 
                          className="text-[8px] uppercase tracking-widest text-red-400/70 hover:text-red-400 bg-red-500/10 px-2 py-1 rounded-lg transition-colors"
                        >
                          🗑
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pied de tableau */}
          {reservations.length > 0 && (
            <div className="px-6 py-4 border-t border-[#D4B595]/20 flex justify-between items-center">
              <p className="text-[8px] uppercase tracking-widest text-[#E5DCD3]/30">
                ✦ {reservations.length} réservation(s) trouvée(s)
              </p>
              <p className="text-[8px] uppercase tracking-widest text-[#E5DCD3]/30">
                Mis à jour en temps réel
              </p>
            </div>
          )}
        </motion.div>

        {/* Message si aucune réservation */}
        {!isLoading && reservations.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <span className="text-5xl mb-4 block text-[#D4B595]/30">📅</span>
            <p className="text-[11px] uppercase tracking-widest text-[#E5DCD3]/30 italic">
              Aucune réservation trouvée
            </p>
          </motion.div>
        )}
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