import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { addReservation } from "../services/reservationService";
import { getChambreById } from "../services/chambresService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ReservationForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [chambre, setChambre] = useState(null);
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [error, setError] = useState("");
  const [nuits, setNuits] = useState(0);
  const [total, setTotal] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchChambre = async () => {
      const data = await getChambreById(id);
      setChambre(data);
    };
    fetchChambre();
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (dateDebut && dateFin && chambre) {
      const debut = new Date(dateDebut);
      const fin = new Date(dateFin);
      const diff = (fin - debut) / (1000 * 60 * 60 * 24);

      if (diff > 0) {
        setNuits(diff);
        setTotal(diff * chambre.prix);
        setError("");
      } else {
        setNuits(0);
        setTotal(0);
        if (dateFin) setError("La date de fin doit être après la date de début");
      }
    }
  }, [dateDebut, dateFin, chambre]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (nuits <= 0) return setError("Dates invalides");
    setIsSubmitting(true);
    try {
      const reservation = await addReservation({
        chambre_id: id,
        nom_client: nom,
        email_client: email,
        telephone_client: telephone,
        date_debut: dateDebut,
        date_fin: dateFin,
      });
      navigate(`/paiement/${reservation.id}`, { state: { reservation, chambre } });
    } catch (err) {
      setError("Chambre déjà réservée pour ces dates");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!chambre) return (
    <div className="min-h-screen bg-[#FBF7F2] flex items-center justify-center">
      <div className="text-center">
        <div className="w-10 h-10 border-t-2 border-[#D4B595] rounded-full animate-spin mb-4 mx-auto"></div>
        <p className="text-[10px] uppercase tracking-widest text-[#2C2825]/40 animate-pulse">Chargement de votre séjour...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FBF7F2] text-[#2C2825] antialiased overflow-x-hidden">
      <Navbar />

      {/* --- HERO PLUS COMPACT POUR MOBILE --- */}
      <section className="relative h-[25vh] md:h-[35vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={chambre.image}
            className="w-full h-full object-cover animate-slow-zoom" 
            alt={chambre.nom}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2C2825]/80 via-[#2C2825]/60 to-[#2C2825]/80"></div>
        </div>
        
        <div className="relative z-10 text-center text-[#E5DCD3] animate-fade-in-up px-4">
          {/* Badge */}
          <div className="flex justify-center mb-2 md:mb-4">
            <span className="inline-flex items-center gap-2 bg-[#D4B595]/20 backdrop-blur-md px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-[#D4B595]/30">
              <span className="w-1 h-1 md:w-1.5 md:h-1.5 bg-[#D4B595] rounded-full animate-pulse"></span>
              <span className="text-[6px] md:text-[7px] uppercase tracking-[0.3em] text-[#D4B595]">Réservation</span>
            </span>
          </div>
          
          <h1 className="text-2xl md:text-5xl font-serif italic tracking-wider text-[#E5DCD3] mb-2 md:mb-3">
            Finalisez votre séjour
          </h1>
          <div className="w-12 md:w-16 h-[1px] bg-[#D4B595] mx-auto"></div>
        </div>
      </section>

      <main className="container mx-auto px-4 md:px-6 py-8 md:py-16 max-w-6xl">
        <motion.button 
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          onClick={() => navigate(-1)} 
          className="group flex items-center gap-2 md:gap-3 text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[#2C2825]/40 hover:text-[#D4B595] transition-all mb-8 md:mb-16"
        >
          <span className="text-base md:text-lg transition-transform group-hover:-translate-x-1">←</span> 
          Retour aux détails
        </motion.button>

        {/* SUR MOBILE : RÉCAPITULATIF EN HAUT */}
        <div className="block lg:hidden mb-8">
          <div className="bg-white p-5 rounded-2xl shadow-lg border border-[#D4B595]/10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg overflow-hidden">
                <img src={chambre.image} alt={chambre.nom} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="text-base font-serif text-[#2C2825]">{chambre.nom}</h4>
                <p className="text-[7px] text-[#2C2825]/40 uppercase tracking-widest">{chambre.type}</p>
              </div>
            </div>
            
            <div className="flex justify-between items-center mb-2 text-xs">
              <span className="text-[#2C2825]/60">Prix / nuit</span>
              <span className="font-serif text-[#2C2825]">{chambre.prix.toLocaleString()} Ar</span>
            </div>
            <div className="flex justify-between items-center mb-2 text-xs">
              <span className="text-[#2C2825]/60">Nombre de nuits</span>
              <span className="font-serif text-[#2C2825]">{nuits}</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-[#D4B595]/10 mt-2">
              <span className="text-[9px] uppercase tracking-widest text-[#D4B595] font-bold">Total</span>
              <span className="text-xl font-serif italic text-[#2C2825]">{total.toLocaleString()} Ar</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20">
          
          {/* FORMULAIRE (GAUCHE) - PLUS VISIBLE */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="lg:col-span-7"
          >
            <div className="mb-8 md:mb-12">
              <span className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-[#D4B595] block mb-2">Vos informations</span>
              <h2 className="text-3xl md:text-4xl font-serif italic text-[#2C2825] leading-tight">
                Détails de <br className="hidden md:block"/><span className="text-[#D4B595]">coordonnées</span>
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
              {/* Champs plus visibles avec fond léger */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                <div className="relative bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-[#D4B595]/20 focus-within:border-[#D4B595] focus-within:shadow-lg transition-all">
                  <label className="block text-[8px] uppercase tracking-[0.2em] text-[#D4B595] mb-1 font-bold">Nom complet</label>
                  <input
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    required
                    className="w-full bg-transparent outline-none text-sm md:text-base text-[#2C2825] placeholder:text-[#2C2825]/30"
                    placeholder="JEAN DUPONT"
                  />
                </div>
                <div className="relative bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-[#D4B595]/20 focus-within:border-[#D4B595] focus-within:shadow-lg transition-all">
                  <label className="block text-[8px] uppercase tracking-[0.2em] text-[#D4B595] mb-1 font-bold">Téléphone</label>
                  <input
                    type="tel"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    required
                    className="w-full bg-transparent outline-none text-sm md:text-base text-[#2C2825]"
                    placeholder="+261 00 000 00"
                  />
                </div>
              </div>

              <div className="relative bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-[#D4B595]/20 focus-within:border-[#D4B595] focus-within:shadow-lg transition-all">
                <label className="block text-[8px] uppercase tracking-[0.2em] text-[#D4B595] mb-1 font-bold">Adresse Email <span className="text-[#2C2825]/30 font-normal">(optionnel)</span></label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent outline-none text-sm md:text-base text-[#2C2825] font-light"
                  placeholder="votre@email.com"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                <div className="relative bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-[#D4B595]/20 focus-within:border-[#D4B595] focus-within:shadow-lg transition-all">
                  <label className="block text-[8px] uppercase tracking-[0.2em] text-[#D4B595] mb-1 font-bold">Arrivée</label>
                  <input
                    type="date"
                    value={dateDebut}
                    onChange={(e) => setDateDebut(e.target.value)}
                    required
                    className="w-full bg-transparent outline-none text-xs md:text-sm text-[#2C2825] uppercase"
                  />
                </div>
                <div className="relative bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-[#D4B595]/20 focus-within:border-[#D4B595] focus-within:shadow-lg transition-all">
                  <label className="block text-[8px] uppercase tracking-[0.2em] text-[#D4B595] mb-1 font-bold">Départ</label>
                  <input
                    type="date"
                    value={dateFin}
                    onChange={(e) => setDateFin(e.target.value)}
                    required
                    className="w-full bg-transparent outline-none text-xs md:text-sm text-[#2C2825] uppercase"
                  />
                </div>
              </div>

              {error && (
                <motion.p 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="text-red-400 text-[10px] uppercase tracking-widest italic bg-red-50 p-4 rounded-xl border-l-4 border-red-200"
                >
                  {error}
                </motion.p>
              )}

              {/* BOUTON SUR DESKTOP */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="hidden lg:block w-full py-5 bg-[#D4B595] text-[#2C2825] text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#2C2825] hover:text-[#E5DCD3] transition-all duration-500 rounded-xl shadow-lg disabled:bg-[#2C2825]/20 active:scale-95"
              >
                {isSubmitting ? "Finalisation..." : "Confirmer le séjour"}
              </button>
            </form>
          </motion.div>

          {/* RÉCAPITULATIF (DROITE) - SUR DESKTOP SEULEMENT */}
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="hidden lg:block lg:col-span-5"
          >
            <div className="sticky top-32 bg-white p-8 rounded-3xl shadow-xl border border-[#D4B595]/10">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-1 h-1 bg-[#D4B595] rounded-full"></span>
                <h3 className="text-[10px] uppercase tracking-[0.4em] text-[#2C2825]/40 font-bold">
                  Résumé de votre sélection
                </h3>
              </div>
              
              <div className="flex flex-col gap-6 mb-8 group">
                {/* Image */}
                <div className="overflow-hidden rounded-2xl bg-[#FBF7F2] shadow-lg">
                   <img 
                     src={chambre.image} 
                     alt={chambre.nom} 
                     className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700" 
                   />
                </div>
                <div>
                  <h4 className="text-2xl font-serif italic text-[#2C2825] group-hover:text-[#D4B595] transition-colors">
                    {chambre.nom}
                  </h4>
                  <p className="text-[8px] text-[#2C2825]/40 uppercase tracking-widest mt-2">{chambre.type}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-[#2C2825]/60 text-xs uppercase tracking-widest py-2 border-b border-[#D4B595]/10">
                  <span>Tarif / nuit</span>
                  <span className="font-serif normal-case text-base text-[#2C2825]">{chambre.prix.toLocaleString()} Ar</span>
                </div>
                <div className="flex justify-between items-center text-[#2C2825]/60 text-xs uppercase tracking-widest py-2 border-b border-[#D4B595]/10">
                  <span>Nombre de nuits</span>
                  <span className="font-serif text-base text-[#2C2825]">{nuits}</span>
                </div>
                <div className="flex justify-between items-center pt-4">
                  <span className="text-[10px] uppercase tracking-widest text-[#D4B595] font-bold">Total</span>
                  <span className="text-3xl font-serif italic text-[#2C2825]">{total.toLocaleString()} Ar</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* BOUTON SUR MOBILE (FIXÉ EN BAS) */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-[#D4B595]/10 z-50">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full py-4 bg-[#D4B595] text-[#2C2825] text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#2C2825] hover:text-[#E5DCD3] transition-all duration-500 rounded-xl shadow-lg disabled:bg-[#2C2825]/20"
          >
            {isSubmitting ? "Finalisation..." : "Confirmer la réservation"}
          </button>
        </div>

        {/* ESPACE POUR ÉVITER QUE LE BOUTON FIXÉ NE CACHE DU CONTENU */}
        <div className="lg:hidden h-24"></div>
      </main>

      <Footer />

      <style>{`
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s infinite alternate ease-in-out;
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s forwards ease-out;
          opacity: 0;
        }
        input[type="date"]::-webkit-calendar-picker-indicator {
          opacity: 0.5;
          cursor: pointer;
        }
        input[type="date"]::-webkit-calendar-picker-indicator:hover {
          opacity: 1;
        }
      `}</style>
    </div>
  );
};

export default ReservationForm;