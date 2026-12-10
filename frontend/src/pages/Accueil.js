import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const Accueil = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Données pour la galerie - Photos réalistes d'hôtel de luxe
  const galleryImages = [
    // Chambres
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1200",
      category: "chambre"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&q=80&w=1200",
      category: "chambre"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=1200",
      category: "chambre"
    },
    // Extérieur / Piscine
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=1200",
      category: "exterieur"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1200",
      category: "exterieur"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=1200",
      category: "exterieur"
    },
    // Restaurant
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200",
      category: "restaurant"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1200",
      category: "restaurant"
    },
    // Spa / Bien-être
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200",
      category: "spa"
    },
    {
      id: 10,
      src: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=1200",
      category: "spa"
    },
    // Hall / Réception
    {
      id: 11,
      src: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=1200",
      category: "hall"
    },
    {
      id: 12,
      src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200",
      category: "hall"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#2C2825] text-[#E5DCD3] antialiased overflow-x-hidden">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <header className="relative h-[100svh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-60 animate-slow-zoom" 
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2C2825]/90 via-[#2C2825]/70 to-[#2C2825]/90"></div>
        </div>
        
        <div className="container mx-auto text-center px-6 relative z-10">
          <div className="flex justify-center mb-8">
            <span className="inline-flex items-center gap-2 bg-[#D4B595]/20 backdrop-blur-md px-6 py-2 rounded-full border border-[#D4B595]/30">
              <span className="w-1.5 h-1.5 bg-[#D4B595] rounded-full animate-pulse"></span>
              <span className="text-[8px] uppercase tracking-[0.3em] text-[#D4B595]">Hôtel 5 étoiles</span>
            </span>
          </div>

          <span className="uppercase tracking-[0.4em] text-[9px] md:text-[11px] mb-4 md:mb-6 block text-[#E5DCD3]/60 animate-fade-in-up">
            Bienvenue au
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif text-[#E5DCD3] mb-8 leading-tight animate-fade-in-up delay-200">
            Clos <span className="italic text-[#D4B595]">des Rêves</span>
          </h1>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 animate-fade-in-up delay-500">
            <Link to="/chambres" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-10 py-5 bg-[#D4B595] text-[#2C2825] hover:bg-[#E5DCD3] transition-all duration-700 tracking-[0.2em] text-[10px] uppercase font-bold shadow-xl">
                Réserver mon séjour
              </button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden sm:block">
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#D4B595] to-transparent animate-bounce"></div>
        </div>
      </header>

      {/* --- SECTION BIENVENUE --- */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        {/* Motif de fond subtil */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4B595] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8B7355] rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4B595] block mb-6">L'excellence</span>
            <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight text-[#E5DCD3]">
              Une parenthèse <br />
              <span className="italic text-[#D4B595]">hors du temps</span>
            </h2>
            <p className="text-[#E5DCD3]/70 font-light leading-relaxed text-sm md:text-base">
              Niché au cœur d'un parc centenaire, notre hôtel vous invite à vivre une expérience unique. 
              Entre tradition et modernité, chaque détail a été pensé pour votre bien-être.
            </p>
          </div>
        </div>
      </section>

      {/* --- SECTION SERVICES --- */}
      <section className="py-20 md:py-32 bg-[#35312E]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            
            {/* Image */}
            <div className="w-full lg:w-1/2 relative">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200" 
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                  alt="Service hôtelier"
                />
              </div>
              {/* Badge flottant */}
              <div className="absolute -bottom-6 -right-6 bg-[#D4B595] p-8 rounded-2xl shadow-2xl hidden md:block">
                <p className="text-[#2C2825] font-serif text-4xl italic">5★</p>
              </div>
            </div>
            
            {/* Services */}
            <div className="w-full lg:w-1/2">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4B595] block mb-6">Services d'exception</span>
              <h2 className="text-3xl md:text-5xl font-serif mb-12 leading-tight text-[#E5DCD3]">Le raffinement dans chaque détail</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
                {[
                  { icon: "🛏️", title: "Confort Absolu", desc: "Literie haut de gamme et draps en lin." },
                  { icon: "🍽️", title: "Gastronomie", desc: "Produits locaux sublimés par notre chef." },
                  { icon: "💆", title: "Bien-être", desc: "Espace détente et spa privatisable." },
                  { icon: "🥂", title: "Conciergerie", desc: "Une assistance sur-mesure 24h/24." }
                ].map((service, index) => (
                  <div key={index} className="border-l-2 border-[#D4B595]/30 pl-6 hover:border-[#D4B595] transition-all duration-300">
                    <div className="text-2xl mb-3 text-[#D4B595]">{service.icon}</div>
                    <h3 className="text-[11px] font-bold mb-2 uppercase tracking-widest text-[#E5DCD3]">{service.title}</h3>
                    <p className="text-[#E5DCD3]/60 font-light text-xs leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- GALERIE SANS TITRES NI LIEN --- */}
      <section className="py-20 md:py-32 bg-[#2C2825] relative">
        {/* Motif de fond */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{
               backgroundImage: `radial-gradient(circle at 1px 1px, #D4B595 1px, transparent 0)`,
               backgroundSize: '40px 40px'
             }}>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4B595] block mb-4">Galerie</span>
            <h2 className="text-3xl md:text-5xl font-serif mb-6 text-[#E5DCD3]">L'âme des lieux</h2>
            <p className="text-[#E5DCD3]/60 max-w-2xl mx-auto font-light">
              Découvrez notre établissement à travers ces instants choisis
            </p>
          </div>

          {/* Grille galerie - SANS LÉGENDES */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {galleryImages.map((image) => (
              <div 
                key={image.id}
                onClick={() => setSelectedImage(image)}
                className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <img 
                  src={image.src} 
                  alt=""
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay subtil au survol */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C2825]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Indicateur de zoom au survol */}
                <div className="absolute top-4 right-4 bg-[#D4B595] text-[#2C2825] w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-100 scale-50">
                  <span className="text-lg">+</span>
                </div>
              </div>
            ))}
          </div>

          {/* PAS DE LIEN "VOIR TOUTES LES PHOTOS" */}
        </div>

        {/* Modal galerie - SANS TITRE */}
        {selectedImage && (
          <div 
            className="fixed inset-0 z-50 bg-[#2C2825]/98 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-6xl w-full">
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-[#E5DCD3] hover:text-[#D4B595] text-3xl transition-colors z-10"
              >
                ✕
              </button>
              <img 
                src={selectedImage.src} 
                alt=""
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              
              {/* Navigation flèches (optionnel mais élégant) */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
                  const prevIndex = currentIndex > 0 ? currentIndex - 1 : galleryImages.length - 1;
                  setSelectedImage(galleryImages[prevIndex]);
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#D4B595]/20 hover:bg-[#D4B595] text-[#E5DCD3] hover:text-[#2C2825] w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300"
              >
                ←
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
                  const nextIndex = currentIndex < galleryImages.length - 1 ? currentIndex + 1 : 0;
                  setSelectedImage(galleryImages[nextIndex]);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#D4B595]/20 hover:bg-[#D4B595] text-[#E5DCD3] hover:text-[#2C2825] w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300"
              >
                →
              </button>

              {/* Miniatures en bas (optionnel) */}
              <div className="flex justify-center gap-2 mt-6 overflow-x-auto py-2 px-4">
                {galleryImages.map((img) => (
                  <div 
                    key={img.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImage(img);
                    }}
                    className={`w-16 h-16 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
                      selectedImage.id === img.id ? 'ring-2 ring-[#D4B595] opacity-100' : 'opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img src={img.src} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* --- SECTION EXPÉRIENCES --- */}
      <section className="py-20 md:py-32 bg-[#35312E]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4B595] block mb-6">Expériences</span>
              <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight text-[#E5DCD3]">
                Des moments <br />
                <span className="italic text-[#D4B595]">inoubliables</span>
              </h2>
              <p className="text-[#E5DCD3]/70 font-light leading-relaxed mb-8">
                Au-delà de l'hébergement, vivez des expériences uniques qui rendront votre séjour exceptionnel.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Dîners aux chandelles",
                  "Ateliers de mixologie",
                  "Soins au spa",
                  "Petits-déjeuners en terrasse"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="text-[#D4B595] text-xl">✦</span>
                    <span className="text-sm text-[#E5DCD3]/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800" 
                className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-500"
                alt=""
              />
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" 
                className="rounded-2xl shadow-lg mt-8 hover:scale-105 transition-transform duration-500"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA FINAL --- */}
      <section className="relative py-32 md:py-40 overflow-hidden">
        {/* Image de fond avec overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover"
            alt=""
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2C2825] to-[#2C2825]/90"></div>
        </div>

        {/* Motif décoratif */}
        <div className="absolute inset-0 opacity-10 z-0">
          <div className="absolute top-10 left-10 w-64 h-64 border border-[#D4B595] rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 border border-[#D4B595] rounded-full"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="text-[#D4B595] text-sm uppercase tracking-widest mb-4 block">Réservez maintenant</span>
          <h2 className="text-4xl md:text-6xl font-serif text-[#E5DCD3] mb-8 italic">
            Une expérience <br />à vivre
          </h2>
          <p className="mb-12 text-[#E5DCD3]/70 max-w-lg mx-auto font-light">
            Offrez-vous un séjour inoubliable dans notre havre de paix
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/chambres"
              onClick={(e) => {
                e.preventDefault();
                window.location.href = '/chambres';
              }}
            >
              <button className="px-12 py-5 bg-[#D4B595] text-[#2C2825] hover:bg-[#E5DCD3] transition-all duration-500 uppercase text-[10px] tracking-[0.3em] font-bold shadow-2xl">
                Voir les chambres
              </button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      {/* --- STYLES ANIMATIONS --- */}
      <style>{`
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slow-zoom { animation: slow-zoom 20s infinite alternate ease-in-out; }
        .animate-fade-in-up { animation: fade-in-up 1s forwards ease-out; opacity: 0; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-500 { animation-delay: 0.5s; }
      `}</style>
    </div>
  );
};

export default Accueil;