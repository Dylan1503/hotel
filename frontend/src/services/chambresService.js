import { apiFetch } from "./apiClient";

// ===============================
// GET toutes les chambres
// ===============================
export const getChambres = async (date_debut, date_fin) => {
  let path = "/chambres";
  if (date_debut && date_fin) {
    path += `?date_debut=${date_debut}&date_fin=${date_fin}`;
  }
  return apiFetch(path);
};

// ===============================
// GET chambre par ID
// ===============================
export const getChambreById = async (id) => {
  return apiFetch(`/chambres/${id}`);
};

// ===============================
// CRUD (Ici le token est OBLIGATOIRE)
// ===============================

export const addChambre = async (chambreData) => {
  return apiFetch("/chambres", {
    method: "POST",
    body: JSON.stringify(chambreData),
    auth: true,
  });
};

export const updateChambre = async (id, chambreData) => {
  return apiFetch(`/chambres/${id}`, {
    method: "PUT",
    body: JSON.stringify(chambreData),
    auth: true,
  });
};

export const deleteChambre = async (id) => {
  return apiFetch(`/chambres/${id}`, { method: "DELETE", auth: true });
};
