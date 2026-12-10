import { apiFetch } from "./apiClient";

// ==========================
// Récupérer toutes les réservations
// ==========================
export const getReservations = async (date_debut, date_fin, nom) => {
  let path = "/reservations";
  const params = new URLSearchParams();

  if (date_debut) params.append("date_debut", date_debut);
  if (date_fin) params.append("date_fin", date_fin);
  if (nom) params.append("nom", nom);

  if (params.toString()) {
    path += `?${params.toString()}`;
  }

  return apiFetch(path, { auth: true });
};

// ==========================
// Ajouter une réservation
// ==========================
export const addReservation = async (reservation) => {
  return apiFetch("/reservations", {
    method: "POST",
    body: JSON.stringify(reservation),
  });
};

// ==========================
// Ajouter une réservation depuis l'admin (confirmée immédiatement)
// ==========================
export const createReservationAdmin = async (reservation) => {
  return apiFetch("/reservations/admin", {
    method: "POST",
    body: JSON.stringify(reservation),
    auth: true,
  });
};

// ==========================
// Valider une réservation
// ==========================
export const validerReservation = async (id) => {
  return apiFetch(`/reservations/${id}/valider`, { method: "PUT", auth: true });
};

// ==========================
// Annuler une réservation
// ==========================
export const annulerReservation = async (id) => {
  return apiFetch(`/reservations/${id}/annuler`, { method: "PUT", auth: true });
};

// ==========================
// Supprimer une réservation
// ==========================
export const deleteReservation = async (id) => {
  return apiFetch(`/reservations/${id}`, { method: "DELETE", auth: true });
};

// ==========================
// Modifier une réservation
// ==========================
export const updateReservation = async (id, data) => {
  return apiFetch(`/reservations/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
    auth: true,
  });
};
