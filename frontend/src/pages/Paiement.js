import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { initiatePayment } from "../services/paymentService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const METHODS = [
  { id: "card", label: "Carte bancaire", hint: "Visa / Mastercard" },
  { id: "mvola", label: "MVola", hint: "Telma" },
  { id: "orange_money", label: "Orange Money", hint: "Orange Madagascar" },
  { id: "airtel_money", label: "Airtel Money", hint: "Airtel Madagascar" },
];

const Paiement = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [method, setMethod] = useState("card");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const reservation = state?.reservation;
  const chambre = state?.chambre;

  const handlePay = async () => {
    setIsLoading(true);
    setError("");
    try {
      const { paymentUrl } = await initiatePayment(id, method);
      window.location.href = paymentUrl;
    } catch (err) {
      setError(err.message || "Impossible de démarrer le paiement");
      setIsLoading(false);
    }
  };

  if (!reservation) {
    return (
      <div className="min-h-screen bg-[#FBF7F2] flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center text-center px-4">
          <div>
            <p className="text-sm uppercase tracking-widest text-[#2C2825]/60 mb-4">
              Les détails de cette réservation ne sont plus disponibles.
            </p>
            <button
              onClick={() => navigate("/chambres")}
              className="px-6 py-3 bg-[#D4B595] text-[#2C2825] text-[10px] uppercase tracking-[0.4em] font-bold rounded-xl"
            >
              Retour aux chambres
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF7F2] text-[#2C2825] antialiased">
      <Navbar />

      <main className="container mx-auto px-4 md:px-6 py-16 md:py-24 max-w-2xl">
        <div className="text-center mb-10">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4B595] block mb-2">Dernière étape</span>
          <h1 className="text-3xl md:text-4xl font-serif italic text-[#2C2825]">Paiement sécurisé</h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl border border-[#D4B595]/10 p-8 md:p-10"
        >
          <div className="flex justify-between items-center pb-4 border-b border-[#D4B595]/10">
            <span className="text-xs uppercase tracking-widest text-[#2C2825]/60">Chambre</span>
            <span className="font-serif text-[#2C2825]">{chambre?.nom || `#${reservation.chambre_id}`}</span>
          </div>
          <div className="flex justify-between items-center py-4 border-b border-[#D4B595]/10">
            <span className="text-xs uppercase tracking-widest text-[#2C2825]/60">Séjour</span>
            <span className="font-serif text-[#2C2825]">{reservation.date_debut} → {reservation.date_fin}</span>
          </div>
          <div className="flex justify-between items-center py-6 border-b border-[#D4B595]/10">
            <span className="text-[10px] uppercase tracking-widest text-[#D4B595] font-bold">Total à payer</span>
            <span className="text-3xl font-serif italic text-[#2C2825]">{Number(reservation.montant).toLocaleString()} Ar</span>
          </div>

          <p className="text-[9px] text-[#2C2825]/40 uppercase tracking-widest mt-6 mb-3">Choisissez un moyen de paiement</p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {METHODS.map((m) => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`text-left px-5 py-4 rounded-xl border transition-all ${
                  method === m.id
                    ? "border-[#D4B595] bg-[#D4B595]/10"
                    : "border-[#D4B595]/20 hover:border-[#D4B595]/50"
                }`}
              >
                <span className="block text-sm font-serif text-[#2C2825]">{m.label}</span>
                <span className="block text-[9px] uppercase tracking-widest text-[#2C2825]/40">{m.hint}</span>
              </button>
            ))}
          </div>

          {error && (
            <p className="text-red-500 text-xs uppercase tracking-widest bg-red-50 p-4 rounded-xl mb-6 border-l-4 border-red-300">
              {error}
            </p>
          )}

          <button
            onClick={handlePay}
            disabled={isLoading}
            className="w-full py-5 bg-[#D4B595] text-[#2C2825] text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#2C2825] hover:text-[#E5DCD3] transition-all duration-500 rounded-xl shadow-lg disabled:opacity-50"
          >
            {isLoading ? "Redirection vers le paiement..." : "Payer maintenant"}
          </button>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Paiement;
