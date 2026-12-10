import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from "framer-motion";
import NavbarAdmin from "../components/navbarAdmin";
import { getChambres } from "../services/chambresService";
import { getReservations, validerReservation, annulerReservation } from "../services/reservationService";

const AdminDashboard = () => {
  const [reservations, setReservations] = useState([]);
  const [stats, setStats] = useState({
    resCeMois: 0,
    chambresDispo: 0,
    tauxOccupation: 0,
    chiffreAffairesTotal: 0,
    totalChambres: 0
  });
  const [monthlyData, setMonthlyData] = useState([]);
  const [revenueTrend, setRevenueTrend] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fonction de récupération des données
  const fetchData = async () => {
    try {
      setLoading(true);
      const [chambres, resData] = await Promise.all([
        getChambres(),
        getReservations()
      ]);

      setReservations(resData);

      const mtn = new Date();
      const moisActuel = mtn.getMonth();
      const anneeActuelle = mtn.getFullYear();

      // 1. CALCULS DES CHAMBRES
      const totalChambres = chambres.length;
      const dispo = chambres.filter(c => c.disponible_aujourdhui === true).length;
      const occupees = totalChambres - dispo;
      
      // 2. CHIFFRE D'AFFAIRES GLOBAL
      const CA_Total = resData
        .filter(r => r.statut === 'validee')
        .reduce((sum, res) => sum + (parseFloat(res.montant) || 0), 0);

      // 3. RÉSERVATIONS DU MOIS EN COURS
      const resCeMois = resData.filter(r => {
        const d = new Date(r.date_debut);
        return d.getMonth() === moisActuel && d.getFullYear() === anneeActuelle;
      }).length;

      // 4. PRÉPARATION DU GRAPHIQUE
      const moisNoms = ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"];
      const statsMensuelles = moisNoms.map((nom, index) => ({
        name: nom,
        revenue: resData
          .filter(r => new Date(r.date_debut).getMonth() === index && r.statut === 'validee')
          .reduce((sum, res) => sum + (parseFloat(res.montant) || 0), 0)
      }));

      // 5. TENDANCE RÉELLE : revenu du mois en cours vs mois précédent
      const moisPrecedent = moisActuel === 0 ? 11 : moisActuel - 1;
      const revenuMoisActuel = statsMensuelles[moisActuel].revenue;
      const revenuMoisPrecedent = statsMensuelles[moisPrecedent].revenue;
      let trend = null;
      if (revenuMoisPrecedent > 0) {
        const variation = ((revenuMoisActuel - revenuMoisPrecedent) / revenuMoisPrecedent) * 100;
        trend = `${variation >= 0 ? "+" : ""}${variation.toFixed(0)}%`;
      } else if (revenuMoisActuel > 0) {
        trend = "Nouveau";
      }

      setMonthlyData(statsMensuelles);
      setRevenueTrend(trend);
      setStats({
        resCeMois: resCeMois,
        chambresDispo: dispo,
        tauxOccupation: totalChambres > 0 ? ((occupees / totalChambres) * 100).toFixed(1) : 0,
        chiffreAffairesTotal: CA_Total,
        totalChambres: totalChambres
      });

    } catch (error) {
      console.error("Erreur de chargement des statistiques:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Gestion des actions
  const handleAction = async (id, actionFn) => {
    if (window.confirm("Voulez-vous confirmer cette action ?")) {
      try {
        await actionFn(id);
        fetchData();
      } catch (error) {
        alert("Erreur lors de la mise à jour");
      }
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-[#2C2825] to-[#3A3530] flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-[#D4B595]/20 border-t-[#D4B595] rounded-full animate-spin mb-6 mx-auto"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl text-[#D4B595]/30">✦</span>
          </div>
        </div>
        <p className="text-[11px] uppercase tracking-widest text-[#E5DCD3]/50 animate-pulse">
          Réveil du dashboard...
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2C2825] to-[#3A3530] text-[#E5DCD3] antialiased overflow-x-hidden">
      <NavbarAdmin />
      
      {/* Motif de fond subtil */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#D4B595]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-[#8B7355]/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#D4B595]/5 rounded-full"></div>
      </div>

      <main className="relative container mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12 max-w-7xl z-10">
        {/* En-tête avec date */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 md:mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-[#D4B595] rounded-full animate-pulse"></span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4B595] font-medium">
                Performance Hôtelière
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif italic text-[#E5DCD3]">
              Tableau de Bord
            </h2>
          </div>
          
          <div className="bg-[#2C2825]/80 backdrop-blur-md px-8 py-4 rounded-2xl border border-[#D4B595]/20 shadow-xl">
            <p className="text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-1">Session en cours</p>
            <p className="text-base font-serif text-[#E5DCD3]">
              {new Date().toLocaleDateString('fr-FR', { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
              })}
            </p>
          </div>
        </div>

        {/* CARTES KPI */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
          <StatCard
            title="Revenu Global"
            value={`${stats.chiffreAffairesTotal.toLocaleString()} Ar`}
            icon="💰"
            trend={revenueTrend}
          />
          <StatCard 
            title="Réservations" 
            value={stats.resCeMois} 
            subtitle="Volume ce mois-ci"
            icon="📅"
          />
          <StatCard 
            title="Occupation" 
            value={`${stats.tauxOccupation}%`} 
            subtitle={`${stats.chambresDispo} chambres libres`}
            icon="📊"
          />
          <StatCard 
            title="Capacité" 
            value={stats.totalChambres} 
            subtitle="Chambres totales"
            icon="🏨"
          />
        </div>

        {/* Grille principale */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          
          {/* GRAPHIQUE DES REVENUS */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 bg-[#2C2825]/80 backdrop-blur-md rounded-3xl shadow-2xl border border-[#D4B595]/20 p-6 md:p-8"
          >
            <div className="flex items-center gap-2 mb-8">
              <span className="w-1 h-1 bg-[#D4B595] rounded-full"></span>
              <h3 className="text-[10px] uppercase tracking-widest text-[#D4B595]/60 font-bold">
                Flux de Revenus Mensuels (Ar)
              </h3>
            </div>
            
            <div className="h-[350px] md:h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#D4B595/10" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fontSize: 11, fill: '#E5DCD3', opacity: 0.6}} 
                    dy={10} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fontSize: 11, fill: '#E5DCD3', opacity: 0.6}} 
                  />
                  <Tooltip 
                    cursor={{fill: 'rgba(212, 181, 149, 0.1)'}} 
                    contentStyle={{
                      backgroundColor: '#2C2825',
                      border: '1px solid rgba(212, 181, 149, 0.3)',
                      borderRadius: '12px',
                      color: '#E5DCD3',
                      fontSize: '11px',
                      padding: '8px 12px',
                      boxShadow: '0 20px 40px -10px rgba(0,0,0,0.5)'
                    }}
                  />
                  <Bar 
                    dataKey="revenue" 
                    fill="#D4B595" 
                    radius={[4, 4, 0, 0]} 
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* LISTE DES ACTIONS PRIORITAIRES */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#2C2825]/80 backdrop-blur-md rounded-3xl shadow-2xl border border-[#D4B595]/20 p-6 md:p-8 flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 bg-[#D4B595] rounded-full"></span>
                <h3 className="text-[10px] uppercase tracking-widest text-[#D4B595]/60 font-bold">
                  Demandes en attente
                </h3>
              </div>
              <span className="bg-[#D4B595]/20 text-[#D4B595] text-[9px] px-4 py-1.5 rounded-full border border-[#D4B595]/30">
                {reservations.filter(r => r.statut === 'en_attente').length}
              </span>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 max-h-[500px] custom-scrollbar">
              {reservations.filter(r => r.statut === 'en_attente').length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center py-12">
                  <span className="text-5xl mb-4 text-[#D4B595]/30">✨</span>
                  <p className="text-[11px] text-[#E5DCD3]/30 italic text-center">
                    Aucune réservation <br/> à valider pour le moment
                  </p>
                </div>
              ) : (
                reservations.filter(r => r.statut === 'en_attente').map((res, index) => (
                  <motion.div 
                    key={res.id} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[#3A3530] rounded-xl p-4 hover:bg-[#453F3A] transition-all border border-[#D4B595]/10"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="text-sm font-medium text-[#E5DCD3]">{res.nom_client}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[8px] text-[#E5DCD3]/50 uppercase tracking-wider">
                            {res.chambre}
                          </span>
                          <span className="w-1 h-1 bg-[#D4B595]/30 rounded-full"></span>
                          <span className="text-[8px] text-[#E5DCD3]/50">
                            {new Date(res.date_debut).toLocaleDateString('fr-FR')}
                          </span>
                        </div>
                      </div>
                      <div className="bg-[#2C2825] px-3 py-1.5 rounded-lg border border-[#D4B595]/20">
                        <p className="text-xs font-serif text-[#D4B595]">
                          {parseFloat(res.montant).toLocaleString()} Ar
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-3">
                      <button 
                        onClick={() => handleAction(res.id, validerReservation)}
                        className="flex-1 text-[8px] uppercase tracking-widest bg-[#D4B595] text-[#2C2825] py-2.5 rounded-lg hover:bg-[#E5DCD3] transition-all duration-300 font-bold"
                      >
                        ✓ Valider
                      </button>
                      <button 
                        onClick={() => handleAction(res.id, annulerReservation)}
                        className="flex-1 text-[8px] uppercase tracking-widest border border-[#D4B595]/30 text-[#E5DCD3]/60 py-2.5 rounded-lg hover:bg-red-500/10 hover:border-red-400/30 hover:text-red-400 transition-all duration-300"
                      >
                        ✕ Annuler
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Pied de carte : paiements réellement encaissés */}
            <div className="mt-6 pt-4 border-t border-[#D4B595]/20 flex justify-between text-[8px] uppercase tracking-widest text-[#E5DCD3]/30">
              <span>💳 Payées en ligne: {reservations.filter(r => r.payment_status === 'paye').length}</span>
              <span>⏳ En attente: {reservations.filter(r => r.payment_status === 'non_paye').length}</span>
            </div>
          </motion.div>
        </div>

        {/* Note de fin - Optionnel et discret */}
        <div className="mt-8 text-center">
          <p className="text-[8px] uppercase tracking-widest text-[#E5DCD3]/20">
            ✦ Dashboard Clos des Rêves • Gestion hôtelière ✦
          </p>
        </div>
      </main>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #3A3530;
          border-radius: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #D4B595;
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
};

// Composant pour les Cartes KPI
const StatCard = ({ title, value, subtitle, icon, trend }) => (
  <motion.div 
    whileHover={{ y: -5, scale: 1.02 }}
    className="bg-[#2C2825]/80 backdrop-blur-md rounded-2xl p-6 shadow-2xl hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] transition-all border border-[#D4B595]/20 group"
  >
    <div className="flex justify-between items-start mb-4">
      <span className="text-3xl group-hover:scale-110 transition-transform text-[#D4B595]">{icon}</span>
      {trend && (
        <span className={`text-[8px] px-2 py-1 rounded-full border ${
          trend.startsWith("-")
            ? "bg-red-500/20 text-red-400 border-red-500/30"
            : "bg-green-500/20 text-green-400 border-green-500/30"
        }`}>
          {trend}
        </span>
      )}
    </div>
    <h3 className="text-[9px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold">{title}</h3>
    <p className="text-2xl md:text-3xl font-serif text-[#E5DCD3] mb-1">{value}</p>
    {subtitle && <p className="text-[8px] text-[#E5DCD3]/30 uppercase tracking-wider">{subtitle}</p>}
  </motion.div>
);

export default AdminDashboard;