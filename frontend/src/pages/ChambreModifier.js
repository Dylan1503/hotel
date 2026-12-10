import React, { useEffect, useState } from "react";
import { updateChambre, getChambreById } from "../services/chambresService";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import NavbarAdmin from "../components/navbarAdmin";

const ChambreModifier = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState({
    nom: "",
    type: "",
    prix: "",
    description: "",
    galerie: [""], // On initialise avec un tableau
  });

  useEffect(() => {
    const fetchChambre = async () => {
      try {
        const ch = await getChambreById(id);
        if (ch) {
          setForm({
            ...ch,
            galerie: ch.galerie && ch.galerie.length > 0 ? ch.galerie : [""]
          });
        }
      } catch (error) {
        console.error("Erreur chargement:", error);
        navigate("/admin/chambres");
      } finally {
        setIsLoading(false);
      }
    };
    fetchChambre();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // --- LOGIQUE GALERIE ---
  const handleImageChange = (index, value) => {
    const newGalerie = [...form.galerie];
    newGalerie[index] = value;
    setForm({ ...form, galerie: newGalerie });
  };

  const addImageField = () => {
    setForm({ ...form, galerie: [...form.galerie, ""] });
  };

  const removeImageField = (index) => {
    const newGalerie = form.galerie.filter((_, i) => i !== index);
    setForm({ ...form, galerie: newGalerie.length > 0 ? newGalerie : [""] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const cleanGalerie = form.galerie.filter(url => url.trim() !== "");
      await updateChambre(id, { 
        ...form, 
        prix: Number(form.prix),
        galerie: cleanGalerie
      });
      navigate("/admin/chambres");
    } catch (error) {
      alert("Erreur lors de la mise à jour");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return (
    <div className="min-h-screen bg-gradient-to-br from-[#2C2825] to-[#3A3530] flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <div className="w-12 h-12 border-3 border-[#D4B595]/20 border-t-[#D4B595] rounded-full animate-spin mb-4 mx-auto"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl text-[#D4B595]/30">✦</span>
          </div>
        </div>
        <p className="text-[10px] uppercase tracking-widest text-[#E5DCD3]/40 animate-pulse">
          Chargement de l'unité...
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2C2825] to-[#3A3530] text-[#E5DCD3] antialiased">
      <NavbarAdmin />

      {/* Motif de fond subtil */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#D4B595]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-[#8B7355]/5 rounded-full blur-3xl"></div>
      </div>

      <main className="relative container mx-auto px-4 md:px-8 py-8 md:py-12 max-w-4xl z-10">
        <motion.button 
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          onClick={() => navigate(-1)} 
          className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#E5DCD3]/40 hover:text-[#D4B595] transition-all mb-8 md:mb-10"
        >
          <span className="text-lg transition-transform group-hover:-translate-x-1">←</span> 
          Annuler les modifications
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            {/* En-tête */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 md:mb-12"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 bg-[#D4B595] rounded-full animate-pulse"></span>
                <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4B595] font-medium">
                  Édition
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif italic text-[#E5DCD3]">
                {form.nom || "Modifier l'Unité"}
              </h2>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-[8px] uppercase tracking-widest text-[#D4B595]/60">Référence</span>
                <span className="text-[9px] font-mono bg-[#3A3530] px-3 py-1 rounded-full border border-[#D4B595]/20">
                  #CH-{id}
                </span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#2C2825]/80 backdrop-blur-md rounded-3xl border border-[#D4B595]/20 shadow-2xl p-6 md:p-8"
            >
              <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                {/* Champs Nom, Type */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="group">
                    <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold group-focus-within:text-[#D4B595]">
                      Nom de la suite
                    </label>
                    <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                      <input 
                        name="nom" 
                        value={form.nom} 
                        onChange={handleChange} 
                        required 
                        className="w-full bg-transparent outline-none text-sm text-[#E5DCD3] placeholder:text-[#E5DCD3]/30"
                      />
                    </div>
                  </div>

                  <div className="group">
                    <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold group-focus-within:text-[#D4B595]">
                      Catégorie
                    </label>
                    <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                      <select 
                        name="type" 
                        value={form.type} 
                        onChange={handleChange} 
                        className="w-full bg-transparent outline-none text-sm text-[#E5DCD3] cursor-pointer"
                      >
                        <option value="Standard" className="bg-[#3A3530]">Standard</option>
                        <option value="Luxe" className="bg-[#3A3530]">Luxe</option>
                        <option value="Suite" className="bg-[#3A3530]">Suite</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Tarif */}
                <div className="group">
                  <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold group-focus-within:text-[#D4B595]">
                    Tarif / Nuit (Ar)
                  </label>
                  <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                    <input 
                      name="prix" 
                      type="number" 
                      value={form.prix} 
                      onChange={handleChange} 
                      required 
                      className="w-full bg-transparent outline-none text-sm text-[#E5DCD3] font-serif"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="group">
                  <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold group-focus-within:text-[#D4B595]">
                    Description
                  </label>
                  <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                    <textarea 
                      name="description" 
                      rows="3" 
                      value={form.description} 
                      onChange={handleChange} 
                      placeholder="Décrivez la chambre, ses équipements, son ambiance..."
                      className="w-full bg-transparent outline-none text-sm text-[#E5DCD3] resize-none placeholder:text-[#E5DCD3]/30"
                    />
                  </div>
                </div>

                {/* ÉDITION DE LA GALERIE */}
                <div className="space-y-4">
                  <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 font-bold">
                    Galerie Photos
                  </label>
                  
                  {form.galerie.map((url, index) => (
                    <div key={index} className="flex gap-3 items-center">
                      <div className="flex-1 bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                        <input 
                          value={url} 
                          onChange={(e) => handleImageChange(index, e.target.value)}
                          placeholder={`URL Photo ${index + 1}`}
                          className="w-full bg-transparent outline-none text-xs text-[#E5DCD3] placeholder:text-[#E5DCD3]/30"
                        />
                      </div>
                      {form.galerie.length > 1 && (
                        <button 
                          type="button" 
                          onClick={() => removeImageField(index)} 
                          className="text-red-400/70 hover:text-red-400 bg-red-500/10 px-3 py-3 rounded-xl transition-all text-xs"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}

                  <button 
                    type="button" 
                    onClick={addImageField} 
                    className="text-[9px] uppercase tracking-widest text-[#D4B595] border border-[#D4B595]/30 px-4 py-3 rounded-xl hover:bg-[#D4B595] hover:text-[#2C2825] transition-all w-full"
                  >
                    + Ajouter une photo
                  </button>
                </div>

                {/* Bouton de soumission */}
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit" 
                  disabled={isSubmitting} 
                  className="w-full py-5 bg-[#D4B595] text-[#2C2825] text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#E5DCD3] transition-all duration-500 rounded-xl shadow-lg disabled:bg-[#2C2825]/20 disabled:hover:bg-[#2C2825]/20 mt-8"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-[#2C2825] border-t-transparent rounded-full animate-spin"></span>
                      Enregistrement...
                    </span>
                  ) : (
                    "Mettre à jour l'unité"
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>

          {/* Preview amélioré */}
          <div className="hidden lg:block">
            <div className="sticky top-32">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-[#2C2825]/80 backdrop-blur-md rounded-3xl border border-[#D4B595]/20 shadow-2xl p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1 h-1 bg-[#D4B595] rounded-full"></span>
                  <span className="text-[8px] uppercase tracking-widest text-[#D4B595]/60 font-bold">
                    Aperçu
                  </span>
                </div>
                
                <div className="aspect-[3/4] bg-[#3A3530] rounded-xl overflow-hidden border border-[#D4B595]/20 group">
                  <img 
                    src={form.galerie[0] || "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=600"} 
                    alt="Preview" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Badge nombre de photos */}
                  <div className="absolute bottom-3 right-3 bg-[#2C2825]/90 text-[#E5DCD3] text-[8px] px-3 py-1.5 rounded-full border border-[#D4B595]/30">
                    {form.galerie.filter(u => u.trim() !== "").length} photo(s)
                  </div>

                  {/* Badge type */}
                  {form.type && (
                    <div className="absolute top-3 left-3 bg-[#D4B595] text-[#2C2825] text-[7px] px-3 py-1.5 rounded-full uppercase tracking-widest font-bold">
                      {form.type}
                    </div>
                  )}
                </div>

                {/* Miniatures des autres images */}
                {form.galerie.filter(i => i !== "").length > 1 && (
                  <div className="mt-4">
                    <p className="text-[7px] uppercase tracking-widest text-[#E5DCD3]/30 mb-2">Autres vues</p>
                    <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                      {form.galerie.slice(1).map((img, idx) => (
                        <div key={idx} className="w-14 h-14 bg-[#3A3530] rounded-lg overflow-hidden flex-shrink-0 border border-[#D4B595]/20">
                          {img ? (
                            <img src={img} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[#E5DCD3]/20 text-xs">+</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Infos rapides */}
                <div className="mt-4 pt-4 border-t border-[#D4B595]/10">
                  <div className="flex justify-between items-center text-[8px] uppercase tracking-widest">
                    <span className="text-[#E5DCD3]/40">Prix actuel</span>
                    <span className="font-serif text-[#D4B595]">{form.prix} Ar</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Note de fin */}
        <p className="text-center mt-8 text-[6px] uppercase tracking-widest text-[#E5DCD3]/20">
          ✦ Modification sécurisée - Clos des Rêves Administration ✦
        </p>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          height: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #3A3530;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #D4B595;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default ChambreModifier;