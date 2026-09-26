import { apiRequest } from "./client";

export const getDrugs = () => apiRequest("/api/drugs/");
export const getDrug = (id) => apiRequest(`/api/drugs/${id}/`);
export const createDrug = (payload) => apiRequest("/api/drugs/", { method: "POST", body: payload });
export const updateDrug = (id, payload) =>
  apiRequest(`/api/drugs/${id}/`, { method: "PATCH", body: payload });
export const deleteDrug = (id) => apiRequest(`/api/drugs/${id}/`, { method: "DELETE" });

export const getTags = () => apiRequest("/api/tags/");
