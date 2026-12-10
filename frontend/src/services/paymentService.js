import { apiFetch } from "./apiClient";

export const getPaymentMethods = async () => {
  return apiFetch("/payments/methods");
};

export const initiatePayment = async (reservationId, method) => {
  return apiFetch("/payments/initiate", {
    method: "POST",
    body: JSON.stringify({ reservation_id: reservationId, method }),
  });
};

export const getPaymentStatus = async (transactionId) => {
  return apiFetch(`/payments/${transactionId}/status`);
};
