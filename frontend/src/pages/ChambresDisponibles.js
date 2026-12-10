import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getChambres } from "../services/chambresService";

// --- COMPOSANT MINI-GALERIE INTELLIGENT ---
const CardImageGallery = ({ chambre }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // On crée la liste d'images : priorité à la galerie, sinon l'image principale
  const galerie = Array.isArray(chambre.galerie) && chambre.galerie.length > 0 
    ? chambre.galerie 
    : [chambre.image];

  // Défilement automatique uniquement s'il y a plus d'une image
  useEffect(() => {
    let interval;
    if (isHovered && galerie.length > 1) {
      interval = setInterval(() => {
        setCurrentIdx((prev) => (prev + 1) % galerie.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isHovered, galerie.length]);

  return (
    <div 
      className="relative overflow-hidden aspect-[4/3] group/gallery cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setCurrentIdx(0); // Reset à la première image au départ de la souris
      }}
    >
      {/* Affichage dynamique des images */}
      {galerie.map((img, idx) => (
        <img 
          key={idx}
          src={img} 
          alt={`${chambre.nom} - ${idx}`} 
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
            idx === currentIdx ? "opacity-100 scale-110" : "opacity-0 scale-100"
          }`} 
        />
      ))}

      {/* Overlay dégradé pour la lisibilité des badges */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

      {/* Barres de progression (uniquement si galerie > 1) */}
      {galerie.length > 1 && (
        <div className="absolute bottom-3 left-0 w-full flex gap-1.5 px-6 z-30">
          {galerie.map((_, idx) => (
            <div key={idx} className="h-[1.5px] flex-1 bg-white/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#D4B595] transition-all ease-linear"
                style={{ 
                  width: idx === currentIdx ? "100%" : "0%",
                  transitionDuration: idx === currentIdx && isHovered ? "2500ms" : "0ms"
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Badge Prix */}
      <div className="absolute top-4 right-4 z-20 bg-[#D4B595] text-[#2C2825] px-4 py-1.5 rounded-full text-xs font-bold shadow-lg transition-transform group-hover/gallery:scale-110">
        {chambre.prix?.toLocaleString()} Ar
      </div>

      {/* Badge Type */}
      <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm">
        <span className="text-[7px] uppercase tracking-[0.2em] text-[#2C2825] font-bold">{chambre.type}</span>
      </div>
    </div>
  );
};

const ChambresDisponibles = () => {
  const [chambres, setChambres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [activeType, setActiveType] = useState("Tous");
  const [sortOrder, setSortOrder] = useState("default");

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getChambres(dateDebut, dateFin);
      setChambres(data);
    } catch (err) { 
      console.error("Erreur de chargement:", err); 
    } finally { 
      setLoading(false); 
    }
  };

  useEffect(() => {
    loadData();
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredAndSorted = useMemo(() => {
    let result = [...chambres];
    if (activeType !== "Tous") result = result.filter((c) => c.type === activeType);
    if (sortOrder === "asc") result.sort((a, b) => a.prix - b.prix);
    else if (sortOrder === "desc") result.sort((a, b) => b.prix - a.prix);
    return result;
  }, [chambres, activeType, sortOrder]);

  const typesDisponibles = ["Tous", ...new Set(chambres.map((c) => c.type))];

  return (
    <div className="min-h-screen bg-[#FBF7F2] text-[#2C2825] antialiased overflow-x-hidden">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative h-[45vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=1800" 
            className="w-full h-full object-cover animate-slow-zoom" 
            alt="Hero Luxe"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2C2825]/60 to-[#2C2825]/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-[#E5DCD3] animate-fade-in-up px-4">
          <h1 className="text-4xl md:text-6xl font-serif italic tracking-wider mb-4">Chambres & Suites</h1>
          <div className="w-16 h-[1px] bg-[#D4B595] mx-auto mb-4"></div>
          <p className="text-[10px] uppercase tracking-[0.4em] font-light">L'expérience ultime de l'hospitalité</p>
        </div>
      </section>

      {/* --- MOTEUR DE RECHERCHE --- */}
      <div className="container mx-auto px-6 -mt-8 relative z-40">
        <form onSubmit={(e) => { e.preventDefault(); loadData(); }} className="max-w-4xl mx-auto">
          <div className="bg-[#2C2825] p-1.5 shadow-2xl flex flex-wrap items-center rounded-2xl border border-[#D4B595]/10">
            <div className="flex-1 min-w-[180px] p-4 bg-[#2C2825]/30">
              <span className="block text-[7px] uppercase tracking-widest text-[#D4B595] mb-1">Arrivée</span>
              <input type="date" value={dateDebut} onChange={(e)=>setDateDebut(e.target.value)} className="w-full text-xs bg-transparent text-[#E5DCD3] outline-none border-none [color-scheme:dark]" />
            </div>
            <div className="flex-1 min-w-[180px] p-4 bg-[#2C2825]/30 border-l border-[#D4B595]/10">
              <span className="block text-[7px] uppercase tracking-widest text-[#D4B595] mb-1">Départ</span>
              <input type="date" value={dateFin} onChange={(e)=>setDateFin(e.target.value)} className="w-full text-xs bg-transparent text-[#E5DCD3] outline-none border-none [color-scheme:dark]" />
            </div>
            <button className="bg-[#D4B595] text-[#2C2825] px-10 py-4 text-[9px] uppercase tracking-widest hover:bg-white transition-all duration-500 font-bold rounded-xl flex-1 md:flex-none">
              Vérifier
            </button>
          </div>
        </form>
      </div>

      <main className="container mx-auto px-6 py-24 max-w-7xl">
        {/* FILTRES */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8 border-b border-[#D4B595]/10 pb-8">
          <div className="flex flex-wrap justify-center gap-8">
            {typesDisponibles.map((type) => (
              <button key={type} onClick={() => setActiveType(type)} className="text-[9px] uppercase tracking-[0.25em] relative pb-2 group">
                <span className={`${activeType === type ? "text-[#2C2825] font-bold" : "text-[#2C2825]/40 group-hover:text-[#2C2825]"}`}>
                  {type}
                </span>
                {activeType === type && <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#D4B595] animate-slide-in"></span>}
              </button>
            ))}
          </div>
          
          <select 
            value={sortOrder} 
            onChange={(e) => setSortOrder(e.target.value)} 
            className="appearance-none bg-transparent text-[9px] uppercase tracking-widest outline-none text-[#2C2825]/50 border border-[#D4B595]/20 px-6 py-2 rounded-full cursor-pointer hover:border-[#D4B595] transition-colors"
          >
            <option value="default">Trier par prix</option>
            <option value="asc">Prix croissant</option>
            <option value="desc">Prix décroissant</option>
          </select>
        </div>

        {/* LISTE DES CHAMBRES */}
        {loading ? (
          <div className="flex flex-col items-center py-40">
            <div className="w-10 h-10 border-t-2 border-[#D4B595] rounded-full animate-spin mb-4"></div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-[#D4B595] animate-pulse">Chargement...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20">
            {filteredAndSorted.map((ch, index) => (
              <Link 
                key={ch.id} 
                to={`/chambres/${ch.id}`} 
                className="group block animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 h-full flex flex-col">
                  
                  {/* GALERIE PHOTO */}
                  <CardImageGallery chambre={ch} />

                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="text-2xl font-serif text-[#2C2825] mb-4 group-hover:text-[#D4B595] transition-colors duration-500">
                      {ch.nom}
                    </h3>
                    <p className="text-[#2C2825]/60 text-sm font-light leading-relaxed line-clamp-2 mb-8 flex-1">
                      {ch.description }
                    </p>
                    <div className="flex justify-between items-center pt-6 border-t border-[#FBF7F2]">
                       <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#D4B595]">
                          Découvrir
                       </span>
                       <span className="text-xl transform group-hover:translate-x-2 transition-transform duration-500 text-[#D4B595]">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <Footer />

      <style>{`
        @keyframes slow-zoom { from { transform: scale(1); } to { transform: scale(1.1); } }
        @keyframes fade-in-up { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slide-in { from { width: 0; } to { width: 100%; } }
        .animate-slow-zoom { animation: slow-zoom 20s infinite alternate ease-in-out; }
        .animate-fade-in-up { animation: fade-in-up 1s forwards cubic-bezier(0.22, 1, 0.36, 1); opacity: 0; }
        .animate-slide-in { animation: slide-in 0.6s forwards ease-out; }
      `}</style>
    </div>
  );
};

export default ChambresDisponibles;