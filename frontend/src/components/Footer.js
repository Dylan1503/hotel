import React from "react";
import { Link } from "react-router-dom";
import { useHotelConfig } from "../context/HotelConfigContext";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { config } = useHotelConfig();

  return (
    <footer className="bg-[#2C2825] text-[#E5DCD3] pt-24 pb-12 overflow-hidden relative">
      {/* Motif de fond subtil (optionnel) */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4B595] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8B7355] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          
          {/* Section 1: Identité & Vision - adapté */}
          <div className="space-y-8 col-span-1 sm:col-span-2 lg:col-span-1">
            <h3 className="text-xl tracking-[0.3em] font-serif uppercase text-[#E5DCD3]">
              Clos <span className="italic font-light text-[#D4B595]">des Rêves</span>
            </h3>
            <p className="text-[#E5DCD3]/50 text-[13px] leading-relaxed max-w-xs font-light italic">
              "L'élégance n'est pas de se faire remarquer, mais de se faire reconsidérer." 
              Une invitation au voyage et à la sérénité.
            </p>
          </div>

          {/* Section 2: Navigation - adapté */}
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#D4B595]">Navigation</h4>
            <ul className="space-y-5">
              {[
                { name: "Accueil", path: "/" },
                { name: "Nos Chambres", path: "/chambres" },
                { name: "Localisation", path: "/localisation" },
                { name: "Espace Privé", path: "/admin" },
              ].map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.path} 
                    className="text-[13px] font-light text-[#E5DCD3]/70 hover:text-[#D4B595] transition-all duration-300 relative group pb-1"
                  >
                    {item.name}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#D4B595] transition-all duration-500 group-hover:w-full"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 3: Informations & Contact - adapté */}
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#D4B595]">Contact</h4>
            <div className="space-y-6">
              <div className="group cursor-default">
                <span className="text-[9px] block text-[#D4B595]/50 mb-1 tracking-widest uppercase">Adresse</span>
                <p className="text-[13px] font-light text-[#E5DCD3]/70 group-hover:text-[#D4B595] transition-colors">
                  {config.adresse}
                </p>
              </div>
              <div className="group cursor-default">
                <span className="text-[9px] block text-[#D4B595]/50 mb-1 tracking-widest uppercase">Réservations</span>
                <p className="text-[13px] font-light text-[#E5DCD3]/70 group-hover:text-[#D4B595] transition-colors">
                  {config.email} <br />
                  {config.telephone}
                </p>
              </div>
            </div>
          </div>

          {/* Section 4: Réseaux sociaux - adapté */}
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#D4B595]">Suivez-nous</h4>
            <div className="flex gap-4">
               {['FB', 'IG', 'LI'].map(social => (
                 <span 
                   key={social} 
                   className="w-10 h-10 border border-[#D4B595]/20 flex items-center justify-center text-[10px] text-[#E5DCD3]/70 hover:bg-[#D4B595] hover:text-[#2C2825] transition-all duration-500 cursor-pointer rounded-full"
                 >
                   {social}
                 </span>
               ))}
            </div>
          </div>
        </div>

        {/* Copyright - adapté */}
        <div className="pt-8 border-t border-[#D4B595]/10 text-center">
          <p className="text-[10px] tracking-widest text-[#E5DCD3]/40">
            © {currentYear} Clos des Rêves. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;