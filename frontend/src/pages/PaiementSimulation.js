import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPaymentStatus, simulatePaymentResult } from "../services/paymentService";

// Atteinte uniquement pour la carte (via Papi, qui redirige vers une page
// hébergée) tant que PAPI_API_KEY n'est pas configuré. MVola/Orange
// Money/Airtel Money n'ont pas de redirection : leur simulation se fait
// directement sur /paiement/retour.
const THEME = { label: "Carte bancaire", color: "#1A1F71", text: "#FFFFFF" };

const PaiementSimulation = () => {
  const { transactionId } = useParams();
  const navigate = useNavigate();
  const [payment, setPayment] = useState(null);
  const [error, setError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState("input"); // "input" -> "confirm"
  const [card, setCard] = useState({ numero: "", expiration: "", cvv: "" });

  useEffect(() => {
    getPaymentStatus(transactionId)
      .then(setPayment)
      .catch((err) => setError(err.message || "Transaction introuvable"));
  }, [transactionId]);

  const handleSimulate = async (status) => {
    setIsProcessing(true);
    try {
      await simulatePaymentResult(transactionId, status);
      navigate(`/paiement/retour?transaction_id=${transactionId}`);
    } catch (err) {
      setError(err.message || "Simulation impossible");
      setIsProcessing(false);
    }
  };

  const inputStepValid = card.numero.length >= 12 && card.expiration.length >= 4 && card.cvv.length >= 3;

  return (
    <div className="min-h-screen bg-[#f2f2f2] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div
          className="px-6 py-5 flex items-center justify-between"
          style={{ backgroundColor: THEME.color, color: THEME.text }}
        >
          <span className="font-bold text-lg">{THEME.label}</span>
          <span className="text-[10px] uppercase tracking-widest opacity-80">Mode test</span>
        </div>

        <div className="p-8">
          <div className="bg-amber-50 border border-amber-200 text-amber-700 text-[11px] rounded-lg p-3 mb-6 text-center uppercase tracking-wide">
            ⚠ Simulation — aucun argent réel n'est débité. Papi n'est pas encore configuré.
          </div>

          {error && <p className="text-red-500 text-sm text-center mb-6">{error}</p>}

          {!error && !payment && (
            <p className="text-center text-gray-400 text-sm">Chargement de la transaction...</p>
          )}

          {payment && (
            <>
              <div className="text-center mb-8">
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Montant à payer</p>
                <p className="text-3xl font-serif text-gray-800">
                  {Number(payment.amount).toLocaleString()} {payment.currency}
                </p>
              </div>

              {step === "input" && (
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Numéro de carte"
                    value={card.numero}
                    onChange={(e) => setCard({ ...card, numero: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-gray-400"
                  />
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="MM/AA"
                      value={card.expiration}
                      onChange={(e) => setCard({ ...card, expiration: e.target.value })}
                      className="w-1/2 border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-gray-400"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      value={card.cvv}
                      onChange={(e) => setCard({ ...card, cvv: e.target.value })}
                      className="w-1/2 border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-gray-400"
                    />
                  </div>

                  <button
                    onClick={() => setStep("confirm")}
                    disabled={!inputStepValid}
                    className="w-full py-4 text-sm font-bold rounded-xl transition-all disabled:opacity-40"
                    style={{ backgroundColor: THEME.color, color: THEME.text }}
                  >
                    Payer
                  </button>
                </div>
              )}

              {step === "confirm" && (
                <>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6 text-center">
                    <p className="text-xs text-gray-500">Vérification 3D Secure en cours...</p>
                  </div>

                  <p className="text-center text-[10px] uppercase tracking-widest text-gray-400 mb-4">
                    En mode test, choisis directement le résultat :
                  </p>

                  <div className="space-y-3">
                    <button
                      onClick={() => handleSimulate("paid")}
                      disabled={isProcessing}
                      className="w-full py-4 bg-green-600 text-white text-sm font-bold rounded-xl hover:bg-green-700 transition-all disabled:opacity-50"
                    >
                      ✅ Simuler un paiement réussi
                    </button>
                    <button
                      onClick={() => handleSimulate("failed")}
                      disabled={isProcessing}
                      className="w-full py-4 bg-red-500 text-white text-sm font-bold rounded-xl hover:bg-red-600 transition-all disabled:opacity-50"
                    >
                      ❌ Simuler un paiement échoué
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaiementSimulation;
