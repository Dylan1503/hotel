import { useEffect, useState } from "react";
import { getChambres, deleteChambre } from "../services/chambresService";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import NavbarAdmin from "../components/navbarAdmin";

export default function ChambreListe() {
  const [chambres, setChambres] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const loadChambres = async () => {
    try {
      setIsLoading(true);
      const data = await getChambres();
      setChambres(data);
    } catch (error) {
      console.error("Erreur chargement chambres", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadChambres();
  }, []);

  const handleSupprimer = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer définitivement cette chambre ?")) return;
    await deleteChambre(id);
    loadChambres();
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
        {/* Header de la page */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8 md:mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-[#D4B595] rounded-full animate-pulse"></span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4B595] font-medium">
                Inventaire
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif italic text-[#E5DCD3]">
              Gestion des Chambres
            </h2>
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/admin/chambres/ajouter")}
            className="bg-[#D4B595] text-[#2C2825] px-8 py-4 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#E5DCD3] transition-all duration-500 rounded-xl shadow-lg flex items-center gap-2"
          >
            <span>+</span> Ajouter une unité
          </motion.button>
        </div>

        {/* Tableau de données */}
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
                  <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-[#D4B595]/60 font-bold">N° Suite</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-[#D4B595]/60 font-bold">Type</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-[#D4B595]/60 font-bold">Tarif</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-[#D4B595]/60 font-bold">Description</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-[#D4B595]/60 font-bold">État</th>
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
                          Mise à jour de l'inventaire...
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : chambres.length > 0 ? (
                  chambres.map((c, index) => (
                    <motion.tr 
                      key={c.id} 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-[#3A3530] transition-colors group"
                    >
                      <td className="px-6 py-5">
                        <span className="text-sm font-medium text-[#E5DCD3] group-hover:text-[#D4B595] transition-colors">
                          {c.nom}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <span className="text-[9px] uppercase tracking-wider bg-[#D4B595]/10 text-[#D4B595] px-3 py-1.5 rounded-full border border-[#D4B595]/20">
                          {c.type}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <span className="font-serif text-[#D4B595] text-base">
                          {Number(c.prix).toLocaleString()} Ar
                        </span>
                      </td>
                      <td className="px-6 py-5 max-w-xs">
                        <p className="text-xs text-[#E5DCD3]/60 line-clamp-2 font-light">
                          {c.description || "—"}
                        </p>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${c.disponible_aujourdhui ? 'bg-green-500 animate-pulse' : 'bg-red-400'}`}></span>
                          <span className={`text-[9px] uppercase tracking-wider font-medium ${c.disponible_aujourdhui ? 'text-green-400' : 'text-red-400'}`}>
                            {c.disponible_aujourdhui ? "Libre" : "Occupée"}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <button 
                            onClick={() => navigate(`/admin/chambres/modifier/${c.id}`)}
                            className="text-[9px] uppercase tracking-widest text-[#D4B595]/60 hover:text-[#D4B595] bg-[#D4B595]/10 px-3 py-1.5 rounded-lg transition-all"
                          >
                            Éditer
                          </button>
                          <button 
                            onClick={() => handleSupprimer(c.id)}
                            className="text-[9px] uppercase tracking-widest text-red-400/60 hover:text-red-400 bg-red-500/10 px-3 py-1.5 rounded-lg transition-all"
                          >
                            Supprimer
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-20">
                      <span className="text-4xl mb-4 block text-[#D4B595]/30">🏨</span>
                      <p className="text-[11px] text-[#E5DCD3]/30 italic">Aucune chambre trouvée.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pied de tableau */}
          {chambres.length > 0 && (
            <div className="px-6 py-4 border-t border-[#D4B595]/20 flex justify-between items-center">
              <p className="text-[8px] uppercase tracking-widest text-[#E5DCD3]/30">
                ✦ {chambres.length} chambre(s) au total
              </p>
              <p className="text-[8px] uppercase tracking-widest text-[#E5DCD3]/30">
                {chambres.filter(c => c.disponible_aujourdhui).length} disponible(s)
              </p>
            </div>
          )}
        </motion.div>

        {/* Note de fin */}
        <p className="text-center mt-6 text-[6px] uppercase tracking-widest text-[#E5DCD3]/20">
          ✦ Gestion d'inventaire - Clos des Rêves Administration ✦
        </p>
      </main>
    </div>
  );
}