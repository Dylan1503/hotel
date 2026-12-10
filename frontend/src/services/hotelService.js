import { apiFetch } from "./apiClient";

export const getHotelConfig = async () => {
  return apiFetch("/hotel");
};

export const updateHotelConfig = async (data) => {
  return apiFetch("/hotel", {
    method: "PUT",
    body: JSON.stringify(data),
    auth: true,
  });
};
