import axios from "axios";

/**
 * Single Axios instance for the PujaGuide API.
 *
 * The base URL comes from VITE_API_URL (see .env.example at the project root).
 * Secrets never live in the frontend: only the public API origin is configured.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 30000,
  headers: { "Content-Type": "application/json" },
});

const TOKEN_KEY = "pujaguide.token";

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Storage can be unavailable in private mode; the app still works.
  }
}

api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/** Normalises API errors into a single readable message. */
export function apiErrorMessage(error, fallback = "Something went wrong") {
  if (axios.isCancel?.(error)) return "";
  const response = error?.response;
  if (response?.data?.details?.length) {
    return response.data.details.map((item) => item.message).join(", ");
  }
  if (response?.data?.message) return response.data.message;
  if (error?.code === "ECONNABORTED") return "The server took too long to respond.";
  if (!error?.response) {
    return "The PujaGuide server is not reachable. Start the backend and try again.";
  }
  return fallback;
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      const isAuthCall = /\/auth\/(login|register|google|forgot-password)/.test(
        error.config?.url || "",
      );
      if (!isAuthCall) {
        setStoredToken(null);
        window.dispatchEvent(new CustomEvent("pujaguide:unauthorized"));
      }
    }
    return Promise.reject(error);
  },
);

/* ------------------------------- endpoints -------------------------------- */

export const authApi = {
  register: (payload) => api.post("/auth/register", payload),
  login: (payload) => api.post("/auth/login", payload),
  google: (credential) => api.post("/auth/google", { credential }),
  forgotPassword: (email) => api.post("/auth/forgot-password", { email }),
  resetPassword: (token, password) => api.post(`/auth/reset-password/${token}`, { password }),
  me: () => api.get("/auth/me"),
  logout: () => api.post("/auth/logout"),
};

export const userApi = {
  profile: () => api.get("/users/profile"),
  update: (payload) => api.put("/users/profile", payload),
  activity: (limit = 20) => api.get(`/users/activity?limit=${limit}`),
  addReminder: (payload) => api.post("/users/reminders", payload),
  deleteReminder: (id) => api.delete(`/users/reminders/${id}`),
  deactivate: () => api.delete("/users/account"),
};

export const pujaApi = {
  list: (params) => api.get("/pujas", { params }),
  get: (id) => api.get(`/pujas/${id}`),
  create: (payload) => api.post("/pujas", payload),
  update: (id, payload) => api.put(`/pujas/${id}`, payload),
  remove: (id) => api.delete(`/pujas/${id}`),
  samagri: () => api.get("/pujas/meta/samagri"),
};

export const panchangApi = {
  cities: () => api.get("/panchang/cities"),
  day: (date, city) => api.get("/panchang", { params: { date, city } }),
  month: (month, city) => api.get(`/panchang/month/${month}`, { params: { city } }),
  range: (start, days, city) =>
    api.get("/panchang/range", { params: { start, days, city } }),
};

export const calendarApi = {
  month: (month, city) => api.get("/calendar", { params: { month, city } }),
  day: (date, city) => api.get(`/calendar/${date}`, { params: { city } }),
  events: (params) => api.get("/calendar/events", { params }),
};

export const festivalApi = {
  list: (params) => api.get("/festivals", { params }),
  upcoming: (params) => api.get("/festivals/upcoming", { params }),
  get: (id, params) => api.get(`/festivals/${id}`, { params }),
};

export const rashifalApi = {
  list: (period) => api.get("/rashifal", { params: { period } }),
  get: (sign) => api.get(`/rashifal/${sign}`),
};

export const progressApi = {
  list: () => api.get("/progress"),
  save: (payload) => api.post("/progress", payload),
  update: (id, payload) => api.put(`/progress/${id}`, payload),
  toggle: (pujaId, stepIndex) => api.post(`/progress/${pujaId}/toggle`, { stepIndex }),
  reset: (id) => api.delete(`/progress/${id}`),
};

export const favoriteApi = {
  list: () => api.get("/favorites"),
  add: (pujaId) => api.post("/favorites", { pujaId }),
  remove: (pujaId) => api.delete(`/favorites/${pujaId}`),
};

export const kundliApi = {
  generate: (payload) => api.post("/kundli/generate", payload),
  list: () => api.get("/kundli"),
};

export const dashboardApi = {
  get: (params) => api.get("/dashboard", { params }),
};

export const adminApi = {
  dashboard: () => api.get("/admin/dashboard"),
  users: (params) => api.get("/admin/users", { params }),
  updateUser: (id, payload) => api.put(`/admin/users/${id}`, payload),
  activity: () => api.get("/admin/activity"),
  createPuja: (payload) => api.post("/admin/pujas", payload),
  updatePuja: (id, payload) => api.put(`/admin/pujas/${id}`, payload),
  deletePuja: (id) => api.delete(`/admin/pujas/${id}`),
  togglePujaFeatured: (id) => api.patch(`/admin/pujas/${id}/featured`),
  createFestival: (payload) => api.post("/admin/festivals", payload),
  updateFestival: (id, payload) => api.put(`/admin/festivals/${id}`, payload),
  deleteFestival: (id) => api.delete(`/admin/festivals/${id}`),
  toggleFestivalFeatured: (id) => api.patch(`/admin/festivals/${id}/featured`),
  events: () => api.get("/admin/events"),
  createEvent: (payload) => api.post("/admin/events", payload),
  updateEvent: (id, payload) => api.put(`/admin/events/${id}`, payload),
  deleteEvent: (id) => api.delete(`/admin/events/${id}`),
  samagri: () => api.get("/admin/samagri"),
  createSamagri: (payload) => api.post("/admin/samagri", payload),
  updateSamagri: (id, payload) => api.put(`/admin/samagri/${id}`, payload),
  deleteSamagri: (id) => api.delete(`/admin/samagri/${id}`),
  updateRashifal: (sign, payload) => api.put(`/admin/rashifal/${sign}`, payload),
  panchangCache: () => api.get("/admin/panchang-cache"),
  clearPanchangCache: () => api.delete("/admin/panchang-cache"),
};

export default api;
