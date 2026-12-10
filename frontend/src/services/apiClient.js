export const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
};

async function parseError(res) {
  try {
    const data = await res.json();
    return data.message || "Une erreur est survenue";
  } catch {
    return "Une erreur est survenue";
  }
}

// Petit wrapper fetch : préfixe l'URL de l'API, ajoute le token admin si
// présent, et déconnecte proprement en cas de session expirée (401).
export async function apiFetch(path, { auth = false, ...options } = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...(auth ? getAuthHeaders() : { "Content-Type": "application/json" }),
      ...(options.headers || {}),
    },
  });

  if (res.status === 401 && auth) {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    window.location.href = "/admin";
    throw new Error("Session expirée");
  }

  if (!res.ok) {
    throw new Error(await parseError(res));
  }

  if (res.status === 204) return null;
  return res.json();
}
