import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useHotelConfig } from "../context/HotelConfigContext";

// Correction icône Leaflet par défaut
const customIcon = new L.Icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  shadowSize: [41, 41],
});

const Localisation = () => {
  const { config } = useHotelConfig();
  const hotelPosition = [Number(config.latitude), Number(config.longitude)];

  return (
    <div className="bg-white min-h-screen flex flex-col font-light overflow-x-hidden">
      <Navbar />

      {/* --- HERO SECTION : Résout le problème de Navbar --- */}
      <section className="relative h-[45vh] flex items-center justify-center bg-neutral-900 overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.5 }}
          transition={{ duration: 1.5 }}
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1800" 
          className="absolute inset-0 w-full h-full object-cover" 
          alt="Situation"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-white"></div>
        
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="relative z-20 text-center text-white px-6"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] mb-4 block opacity-80 font-bold">Nous trouver</span>
          <h1 className="text-4xl md:text-6xl font-serif italic tracking-wider leading-tight">
            Emplacement <br/><span className="text-neutral-300">Privilégié</span>
          </h1>
        </motion.div>
      </section>

      <main className="flex-1 container mx-auto px-6 py-20 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          
          {/* TEXTE D'INTRODUCTION (MOBILE FIRST) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 flex flex-col justify-center space-y-10"
          >
            <div className="space-y-6">
              <h2 className="text-[11px] uppercase tracking-[0.4em] font-bold text-neutral-400">Situation</h2>
              <p className="text-3xl font-serif italic text-neutral-800 leading-relaxed">
                "Au cœur battant de la ville, une parenthèse de sérénité."
              </p>
              <p className="text-sm text-neutral-500 font-light leading-relaxed">
                Idéalement situé dans le quartier historique, notre établissement vous permet d'accéder 
                facilement aux centres d'intérêt majeurs tout en profitant d'un calme absolu.
              </p>
            </div>

            <div className="space-y-8 pt-8 border-t border-neutral-100">
              <div>
                <p className="text-[9px] uppercase text-neutral-900 tracking-widest font-bold mb-3 italic underline decoration-neutral-200">Notre Adresse</p>
                <p className="text-sm text-neutral-600">
                  {config.adresse}
                </p>
              </div>

              <div>
                <p className="text-[9px] uppercase text-neutral-900 tracking-widest font-bold mb-3 italic underline decoration-neutral-200">Accès Direct</p>
                <ul className="text-sm text-neutral-600 space-y-2">
                  <li className="flex items-center gap-2"><span>✦</span> 15 min de l'aéroport (Navette)</li>
                  <li className="flex items-center gap-2"><span>✦</span> 5 min des boutiques de luxe</li>
                </ul>
              </div>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={`https://www.google.com/maps/dir/?api=1&destination=${hotelPosition[0]},${hotelPosition[1]}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-5 bg-neutral-900 text-white text-[10px] uppercase tracking-[0.3em] text-center font-bold shadow-2xl hover:bg-neutral-800 transition-all"
              >
                Tracer l'itinéraire
              </motion.a>
            </div>
          </motion.div>

          {/* CARTE (VISIBLE & COULEURS) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-8 relative min-h-[450px] md:min-h-[600px] border border-neutral-100 shadow-2xl overflow-hidden group"
          >
            {/* Suppression du grayscale : La carte est maintenant en plein éclat */}
            <MapContainer
              center={hotelPosition}
              zoom={15}
              scrollWheelZoom={false}
              style={{ height: "100%", width: "100%", zIndex: 10 }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" // Utilisation du layer Standard coloré
                attribution='© OpenStreetMap'
              />
              <Marker position={hotelPosition} icon={customIcon}>
                <Popup className="font-serif custom-popup">
                  <div className="text-center p-2">
                    <strong className="text-neutral-900">{config.nom}</strong><br />
                    Une expérience inoubliable.
                  </div>
                </Popup>
              </Marker>
            </MapContainer>
            
            {/* Cadre décoratif raffiné */}
            <div className="absolute inset-0 pointer-events-none border-[20px] border-white/10 z-20"></div>
          </motion.div>

        </div>
      </main>

      <Footer />

      {/* Style additionnel pour Leaflet */}
      <style jsx>{`
        .leaflet-container {
          filter: saturate(1.2) contrast(1.1); /* Rend les couleurs encore plus belles */
        }
        .custom-popup .leaflet-popup-content-wrapper {
          border-radius: 0;
          font-family: serif;
          font-style: italic;
        }
      `}</style>
    </div>
  );
};

export default Localisation;