import { apiRequest } from "./client";

export const getCarts = () => apiRequest("/api/carts/");
export const getCart = (id) => apiRequest(`/api/carts/${id}/`);
export const createCart = (pharmacy) => apiRequest("/api/carts/", { method: "POST", body: { pharmacy } });
export const updateCart = (id, payload) => apiRequest(`/api/carts/${id}/`, { method: "PATCH", body: payload });
export const deleteCart = (id) => apiRequest(`/api/carts/${id}/`, { method: "DELETE" });
