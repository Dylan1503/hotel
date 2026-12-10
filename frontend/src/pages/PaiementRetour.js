import React, { useEffect, useRef, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { getPaymentStatus, simulatePaymentResult } from "../services/paymentService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MAX_POLLS = 10;
const POLL_INTERVAL_MS = 3000;

const PaiementRetour = () => {
  const [searchParams] = useSearchParams();
  const transactionId = searchParams.get("transaction_id");
  const [payment, setPayment] = useState(null);
  const [error, setError] = useState("");
  const [isSimulating, setIsSimulating] = useState(false);
  const pollCount = useRef(0);

  useEffect(() => {
    if (!transactionId) {
      setError("Transaction introuvable");
      return;
    }

    let timer;

    const poll = async () => {
      try {
        const data = await getPaymentStatus(transactionId);
        setPayment(data);

        if (data.status === "pending" && pollCount.current < MAX_POLLS) {
          pollCount.current += 1;
          timer = setTimeout(poll, POLL_INTERVAL_MS);
        }
      } catch (err) {
        setError(err.message || "Impossible de vérifier le paiement");
      }
    };

    poll();
    return () => clearTimeout(timer);
  }, [transactionId]);

  const handleSimulate = async (status) => {
    setIsSimulating(true);
    try {
      await simulatePaymentResult(transactionId, status);
      const data = await getPaymentStatus(transactionId);
      setPayment(data);
    } catch (err) {
      setError(err.message || "Simulation impossible");
    } finally {
      setIsSimulating(false);
    }
  };

  const status = payment?.status || "pending";
  const isSandbox = payment?.provider?.endsWith("_sandbox");

  const content = () => {
    if (error) {
      return { title: "Vérification impossible", text: error, color: "text-red-500" };
    }
    if (status === "paid") {
      return { title: "Paiement confirmé", text: "Votre réservation est validée. Conservez votre référence de réservation.", color: "text-green-600" };
    }
    if (status === "failed") {
      return { title: "Paiement échoué", text: "Le paiement n'a pas pu être finalisé. Vous pouvez réessayer depuis votre réservation.", color: "text-red-500" };
    }
    return { title: "Paiement en cours de traitement", text: "Nous attendons la confirmation de votre opérateur. Cela peut prendre quelques instants.", color: "text-amber-500" };
  };

  const { title, text, color } = content();

  return (
    <div className="min-h-screen bg-[#FBF7F2] flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-md">
          <h1 className={`text-2xl font-serif italic mb-4 ${color}`}>{title}</h1>
          <p className="text-sm text-[#2C2825]/60 mb-10">{text}</p>

          {!error && status === "pending" && isSandbox && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-10 text-left">
              <p className="text-[10px] uppercase tracking-widest text-amber-700 mb-4 text-center">
                ⚠ Mode test — cet opérateur n'a pas encore ses vraies clés API
              </p>
              <div className="space-y-2">
                <button
                  onClick={() => handleSimulate("paid")}
                  disabled={isSimulating}
                  className="w-full py-3 bg-green-600 text-white text-xs font-bold rounded-lg hover:bg-green-700 transition-all disabled:opacity-50"
                >
                  ✅ Simuler un paiement réussi
                </button>
                <button
                  onClick={() => handleSimulate("failed")}
                  disabled={isSimulating}
                  className="w-full py-3 bg-red-500 text-white text-xs font-bold rounded-lg hover:bg-red-600 transition-all disabled:opacity-50"
                >
                  ❌ Simuler un paiement échoué
                </button>
              </div>
            </div>
          )}

          <Link
            to="/"
            className="inline-block px-6 py-3 bg-[#D4B595] text-[#2C2825] text-[10px] uppercase tracking-[0.4em] font-bold rounded-xl"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PaiementRetour;
