import { apiFetch } from "./apiClient";

export const changePassword = async (currentPassword, newPassword) => {
  return apiFetch("/admin/password", {
    method: "PUT",
    body: JSON.stringify({ currentPassword, newPassword }),
    auth: true,
  });
};
