import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion"; // Install : npm install framer-motion
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getChambreById } from "../services/chambresService";

const ChambreDetail = () => {
  const { id } = useParams();
  const [chambre, setChambre] = useState(null);
  const [loading, setLoading] = useState(true);

  // --- NOUVEL ÉTAT POUR GÉRER L'IMAGE ACTIVE DE LA GALERIE ---
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchChambre = async () => {
      try {
        const data = await getChambreById(id);
        setChambre(data);
        // On réinitialise l'image active à 0 quand on charge une nouvelle chambre
        setActiveImage(0); 
      } catch (err) {
        console.error("Erreur:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchChambre();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="italic font-serif text-neutral-400 tracking-widest"
      >
        Chargement de l'expérience...
      </motion.div>
    </div>
  );

  if (!chambre) return <div className="text-center py-20 uppercase tracking-widest text-[10px]">Chambre introuvable</div>;

  // --- SÉCURITÉ : Récupérer la galerie, ou l'image principale si la galerie est vide ---
  const galerie = chambre.galerie && chambre.galerie.length > 0 ? chambre.galerie : [chambre.image];

  return (
    <div className="bg-white min-h-screen flex flex-col overflow-hidden">
      <Navbar />

      {/* --- HERO SECTION : MODIFIÉE POUR AFFICHER LA GALERIE --- */}
      <section className="relative h-[65vh] flex items-center justify-center bg-neutral-900 overflow-hidden">
        {/* AnimatePresence permet une transition fluide entre les images de la galerie */}
        <AnimatePresence mode="wait">
          <motion.img 
            key={activeImage} // La clé activeImage force le re-rendu de Framer Motion
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1.05, opacity: 0.6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src={galerie[activeImage]} // On utilise l'image active de la galerie
            className="absolute inset-0 w-full h-full object-cover" 
            alt={chambre.nom}
          />
        </AnimatePresence>
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-white/10"></div>
        
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="relative z-20 text-center text-white px-6"
        >
          <span className="text-[10px] uppercase tracking-[0.6em] mb-4 block opacity-70 font-light">Expérience Exclusive</span>
          <h1 className="text-5xl md:text-7xl font-serif italic tracking-wider leading-tight">
            {chambre.nom}
          </h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "3rem" }}
            transition={{ delay: 1, duration: 1 }}
            className="h-[1px] bg-white/60 mx-auto mt-8"
          ></motion.div>
        </motion.div>

        {/* --- NOUVEAU SÉLECTEUR DE MINIATURES (Hero Overlay) --- */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3 px-4">
          {galerie.map((img, idx) => (
            <button 
              key={idx}
              onClick={() => setActiveImage(idx)} // Change l'image active au clic
              className={`h-1 transition-all duration-700 ${activeImage === idx ? "w-12 bg-white" : "w-6 bg-white/30 hover:bg-white/50"}`}
            />
          ))}
        </div>
      </section>

      {/* --- LE RESTE DU CONTENU EST STRICTEMENT IDENTIQUE --- */}
      <main className="container mx-auto px-6 py-24 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          
          {/* GAUCHE : STORYTELLING --- */}
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-16"
          >
            <div className="space-y-8">
              <h2 className="text-[11px] uppercase tracking-[0.5em] font-bold text-neutral-300">À propos de cette suite</h2>
              <p className="text-3xl md:text-4xl font-serif italic text-neutral-800 leading-[1.4] pr-10">
                "{chambre.description || "Une alliance parfaite entre luxe et confort absolu au cœur de notre établissement."}"
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 py-12 border-y border-neutral-100">
                {[
                  { label: "Type", val: chambre.type },
                  { label: "Wifi", val: "Inclus" },
                  { label: "Service", val: "24/7" },
                  { label: "Vue", val: "Privée" }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ y: 10, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                  >
                     <span className="block text-[10px] uppercase tracking-widest text-neutral-400 mb-3 font-medium">{item.label}</span>
                     <span className="text-sm font-serif italic text-neutral-900">{item.val}</span>
                  </motion.div>
                ))}
            </div>
          </motion.div>

          {/* DROITE : RÉSERVATION (STICKY) --- */}
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 lg:sticky lg:top-32 h-fit"
          >
            <div className="bg-white p-12 border border-neutral-50 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.08)] group">
              <div className="flex justify-between items-baseline mb-12">
                <span className="text-neutral-400 text-[10px] uppercase tracking-[0.3em] font-bold">Tarif nuitée</span>
                <span className="text-4xl font-serif text-neutral-900">
                  {chambre.prix.toLocaleString()} <span className="text-sm italic text-neutral-400 ml-1">Ar</span>
                </span>
              </div>

              <Link to={`/reservation/${chambre.id}`}>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-6 bg-neutral-900 text-white text-[10px] uppercase tracking-[0.5em] font-bold transition-colors hover:bg-neutral-800"
                >
                  Réserver l'expérience
                </motion.button>
              </Link>

              <div className="mt-10 pt-8 border-t border-neutral-50 flex items-center justify-center space-x-4 opacity-40 group-hover:opacity-80 transition-opacity">
                <span className="text-xs">✦</span>
                <p className="text-[9px] leading-relaxed uppercase tracking-[0.2em] font-medium text-center">
                  Conciergerie privée disponible 24h/24
                </p>
                <span className="text-xs">✦</span>
              </div>
            </div>
          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ChambreDetail;