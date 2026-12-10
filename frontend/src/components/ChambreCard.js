import React from 'react';
import { useNavigate } from 'react-router-dom';

const ChambreCard = ({ chambre }) => {
  const navigate = useNavigate();

  // On extrait une version courte de la description pour l'esthétique
  const shortDescription = chambre.description?.length > 80 
    ? `${chambre.description.substring(0, 80)}...` 
    : chambre.description;

  return (
    <div 
      className="group bg-white border border-neutral-100 overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-neutral-200/50"
    >
      {/* Container Image avec effet Zoom */}
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
        <img 
          src={chambre.image_url || chambre.image} 
          alt={chambre.nom} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Badge de Type discret */}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium text-neutral-800 shadow-sm">
            {chambre.type}
          </span>
        </div>
      </div>

      {/* Contenu Texte */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-serif text-neutral-900 group-hover:text-neutral-600 transition-colors cursor-default">
            {chambre.nom}
          </h3>
          <div className="text-right">
            <p className="text-xs uppercase tracking-widest text-neutral-400">Par nuit</p>
            <p className="text-lg font-semibold text-neutral-900">{chambre.prix} Ar</p>
          </div>
        </div>

        <p className="text-neutral-500 text-sm font-light leading-relaxed mb-6 h-10 line-clamp-2">
          {shortDescription || "Une expérience de confort inégalée au cœur de notre établissement."}
        </p>

        {/* Bouton avec animation de remplissage */}
        <button 
          onClick={() => navigate('/reservation', { state: { chambre } })}
          className="relative w-full py-4 text-[11px] uppercase tracking-[0.2em] font-bold border border-neutral-900 overflow-hidden transition-all duration-300 group/btn"
        >
          <span className="relative z-10 group-hover/btn:text-white transition-colors duration-300">
            Réserver maintenant
          </span>
          <div className="absolute inset-0 bg-neutral-900 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-in-out"></div>
        </button>
      </div>
    </div>
  );
};

export default ChambreCard;