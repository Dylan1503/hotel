import React, { useState, useEffect } from "react";

const ChambreForm = ({ chambre, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    nom: "",
    type: "",
    prix: "",
    description: "",
    image: "",
    disponible: true,
  });

  useEffect(() => {
    if (chambre) {
      setFormData({ ...chambre });
    }
  }, [chambre]);

  const handleChange = (e) => {
    const { name, value, type: inputType, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: inputType === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="bg-white border border-neutral-200 p-8 shadow-sm mb-12 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex justify-between items-center mb-8 border-b border-neutral-100 pb-4">
        <h2 className="text-xl font-serif italic text-neutral-800">
          {chambre ? "Modifier la chambre" : "Ajouter une nouvelle chambre"}
        </h2>
        {onCancel && (
          <button onClick={onCancel} className="text-xs uppercase tracking-widest text-neutral-400 hover:text-red-500 transition">
            Annuler
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Nom */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">Nom de la suite</label>
            <input
              name="nom"
              placeholder="Ex: Suite Impériale"
              value={formData.nom}
              onChange={handleChange}
              required
              className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 text-sm focus:bg-white focus:border-neutral-900 outline-none transition-all"
            />
          </div>

          {/* Type */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">Catégorie</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
              className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 text-sm focus:bg-white focus:border-neutral-900 outline-none transition-all appearance-none"
            >
              <option value="">Sélectionner un type</option>
              <option value="Standard">Standard</option>
              <option value="Luxe">Luxe</option>
              <option value="Suite">Suite</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Prix */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">Tarif par nuit (Ar)</label>
            <input
              name="prix"
              type="number"
              placeholder="0.00"
              value={formData.prix}
              onChange={handleChange}
              required
              className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 text-sm focus:bg-white focus:border-neutral-900 outline-none transition-all"
            />
          </div>

          {/* Image */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">URL de la photographie</label>
            <input
              name="image"
              placeholder="https://images.unsplash.com/..."
              value={formData.image}
              onChange={handleChange}
              className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 text-sm focus:bg-white focus:border-neutral-900 outline-none transition-all"
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-1">
          <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">Description courte</label>
          <textarea
            name="description"
            rows="3"
            placeholder="Décrivez l'ambiance et les équipements..."
            value={formData.description}
            onChange={handleChange}
            className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 text-sm focus:bg-white focus:border-neutral-900 outline-none transition-all resize-none"
          />
        </div>

        {/* Toggle Disponibilité */}
        <div className="flex items-center gap-3 py-2">
          <input
            id="disponible"
            name="disponible"
            type="checkbox"
            checked={formData.disponible}
            onChange={handleChange}
            className="w-4 h-4 accent-neutral-900"
          />
          <label htmlFor="disponible" className="text-xs uppercase tracking-widest text-neutral-600 cursor-pointer">
            Disponible immédiatement à la réservation
          </label>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            className="w-full md:w-auto px-12 py-4 bg-neutral-900 text-white text-[10px] uppercase tracking-[0.2em] hover:bg-neutral-800 transition-all shadow-lg"
          >
            Enregistrer les modifications
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChambreForm;