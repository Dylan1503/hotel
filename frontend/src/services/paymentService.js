import { apiFetch } from "./apiClient";

export const getPaymentMethods = async () => {
  return apiFetch("/payments/methods");
};

export const initiatePayment = async (reservationId, method, payerPhone) => {
  return apiFetch("/payments/initiate", {
    method: "POST",
    body: JSON.stringify({ reservation_id: reservationId, method, payer_phone: payerPhone }),
  });
};

export const getPaymentStatus = async (transactionId) => {
  return apiFetch(`/payments/${transactionId}/status`);
};

// Mode sandbox uniquement (tant qu'un moyen de paiement n'a pas ses
// vraies clés) : simule le retour d'un opérateur.
export const simulatePaymentResult = async (transactionId, status) => {
  return apiFetch(`/payments/simulate/${transactionId}`, {
    method: "POST",
    body: JSON.stringify({ status }),
  });
};
