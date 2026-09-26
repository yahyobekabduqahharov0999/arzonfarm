import { apiRequest } from "./client";

export const getPharmacies = () => apiRequest("/api/pharmacies/");
export const getPharmacy = (id) => apiRequest(`/api/pharmacies/${id}/`);
export const createPharmacy = (payload) =>
  apiRequest("/api/pharmacies/", { method: "POST", body: payload });
export const updatePharmacy = (id, payload) =>
  apiRequest(`/api/pharmacies/${id}/`, { method: "PATCH", body: payload });
export const deletePharmacy = (id) =>
  apiRequest(`/api/pharmacies/${id}/`, { method: "DELETE" });

export const getStocks = () => apiRequest("/api/stocks/");
export const getStock = (id) => apiRequest(`/api/stocks/${id}/`);
export const createStock = (payload) =>
  apiRequest("/api/stocks/", { method: "POST", body: payload });
export const updateStock = (id, payload) =>
  apiRequest(`/api/stocks/${id}/`, { method: "PATCH", body: payload });
export const deleteStock = (id) =>
  apiRequest(`/api/stocks/${id}/`, { method: "DELETE" });
