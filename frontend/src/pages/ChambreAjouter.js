import React, { useState } from "react";
import { addChambre } from "../services/chambresService";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import NavbarAdmin from "../components/navbarAdmin";

const ChambreAjouter = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Modification du state initial : 'images' devient un tableau
  const [form, setForm] = useState({
    nom: "",
    type: "",
    prix: "",
    description: "",
    images: [""], // On commence avec un champ vide
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // --- LOGIQUE DE LA GALERIE ---
  const handleImageChange = (index, value) => {
    const newImages = [...form.images];
    newImages[index] = value;
    setForm({ ...form, images: newImages });
  };

  const addImageField = () => {
    setForm({ ...form, images: [...form.images, ""] });
  };

  const removeImageField = (index) => {
    if (form.images.length > 1) {
      const newImages = form.images.filter((_, i) => i !== index);
      setForm({ ...form, images: newImages });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addChambre({ 
        ...form, 
        prix: Number(form.prix),
        description: form.description,
        images: form.images.filter(img => img.trim() !== "") 
      });
      navigate("/admin/chambres");
    } catch (error) {
      alert("Erreur lors de l'ajout");
    } finally {
      setIsSubmitting(false);
    }
  };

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
          Annuler et retourner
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
                  Configuration
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif italic text-[#E5DCD3]">
                Nouvelle Unité
              </h2>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#2C2825]/80 backdrop-blur-md rounded-3xl border border-[#D4B595]/20 shadow-2xl p-6 md:p-8"
            >
              <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                {/* Champs Nom, Type, Prix */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="group">
                    <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold group-focus-within:text-[#D4B595]">
                      Numéro de chambre
                    </label>
                    <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                      <input 
                        name="nom" 
                        placeholder="ex: 204" 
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
                        required 
                        className="w-full bg-transparent outline-none text-sm text-[#E5DCD3] cursor-pointer"
                      >
                        <option value="" className="bg-[#3A3530]">Sélectionner...</option>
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
                    Tarif par nuit (Ar)
                  </label>
                  <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                    <input 
                      name="prix" 
                      type="number" 
                      placeholder="0.00" 
                      value={form.prix} 
                      onChange={handleChange} 
                      required 
                      className="w-full bg-transparent outline-none text-sm text-[#E5DCD3] font-serif placeholder:text-[#E5DCD3]/30"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="group">
                  <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 mb-2 font-bold group-focus-within:text-[#D4B595]">
                    Description de la chambre
                  </label>
                  <div className="bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                    <textarea 
                      name="description" 
                      placeholder="Décrivez la chambre, ses équipements, son ambiance..." 
                      value={form.description} 
                      onChange={handleChange} 
                      rows="4"
                      className="w-full bg-transparent outline-none text-sm text-[#E5DCD3] resize-none placeholder:text-[#E5DCD3]/30"
                    />
                  </div>
                </div>

                {/* SECTION GALERIE D'IMAGES */}
                <div className="space-y-4">
                  <label className="block text-[8px] uppercase tracking-widest text-[#D4B595]/60 font-bold">
                    Galerie Photos (URLs)
                  </label>
                  
                  {form.images.map((imgUrl, index) => (
                    <div key={index} className="flex gap-3 items-center">
                      <div className="flex-1 bg-[#3A3530] border border-[#D4B595]/20 rounded-xl p-3 focus-within:border-[#D4B595] transition-all">
                        <input 
                          placeholder={`URL Photo ${index + 1}`}
                          value={imgUrl}
                          onChange={(e) => handleImageChange(index, e.target.value)}
                          className="w-full bg-transparent outline-none text-xs text-[#E5DCD3] placeholder:text-[#E5DCD3]/30"
                        />
                      </div>
                      {form.images.length > 1 && (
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
                    "Créer l'unité avec galerie"
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>

          {/* Preview */}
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
                    Aperçu Galerie ({form.images.filter(i => i !== "").length})
                  </span>
                </div>
                
                <div className="aspect-[3/4] bg-[#3A3530] rounded-xl overflow-hidden border border-[#D4B595]/20">
                  {form.images[0] ? (
                    <img 
                      src={form.images[0]} 
                      alt="Main" 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-[#E5DCD3]/20 italic text-[9px] p-8 text-center">
                      <span className="text-4xl mb-2">🖼️</span>
                      Images de la galerie
                    </div>
                  )}
                </div>

                {/* Miniatures des autres images */}
                {form.images.filter(i => i !== "").length > 1 && (
                  <div className="mt-4">
                    <p className="text-[7px] uppercase tracking-widest text-[#E5DCD3]/30 mb-2">Autres vues</p>
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {form.images.slice(1).map((img, idx) => (
                        <div key={idx} className="w-12 h-12 bg-[#3A3530] rounded-lg overflow-hidden flex-shrink-0 border border-[#D4B595]/20">
                          {img && <img src={img} alt="" className="w-full h-full object-cover" />}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Note de fin */}
        <p className="text-center mt-8 text-[6px] uppercase tracking-widest text-[#E5DCD3]/20">
          ✦ Ajout sécurisé - Clos des Rêves Administration ✦
        </p>
      </main>
    </div>
  );
};

export default ChambreAjouter;