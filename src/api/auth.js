import { apiRequest, tokenStorage } from "./client";

export async function login(phoneNumber, password) {
  const data = await apiRequest("/api/auth/token/", {
    method: "POST",
    body: { phone_number: phoneNumber, password },
  });

  tokenStorage.setTokens(data);
  return data;
}

export async function register({ phoneNumber, password, email, name }) {
  const metadata = name?.trim() ? { name: name.trim() } : {};
  const data = await apiRequest("/api/auth/register/", {
    method: "POST",
    body: {
      phone_number: phoneNumber,
      password,
      ...(email?.trim() ? { email: email.trim() } : {}),
      role: "user",
      metadata,
    },
  });

  tokenStorage.setTokens(data);
  return data;
}

export function logout() {
  tokenStorage.clear();
}

export async function getProfile() {
  return apiRequest("/api/auth/view-profile/");
}

export async function updateProfile(payload) {
  return apiRequest("/api/auth/update-profile/", {
    method: "PATCH",
    body: payload,
  });
}

export async function changePassword(oldPassword, newPassword) {
  return apiRequest("/api/auth/change-password/", {
    method: "POST",
    body: {
      old_password: oldPassword,
      new_password: newPassword,
    },
  });
}

export const getUsers = () => apiRequest("/api/auth/users/");
export const getUser = (id) => apiRequest(`/api/auth/users/${id}/`);
export const createAdminUser = (payload) =>
  apiRequest("/api/auth/users/", { method: "POST", body: payload });
export const updateUser = (id, payload) =>
  apiRequest(`/api/auth/users/${id}/`, { method: "PATCH", body: payload });
export const deleteUser = (id) =>
  apiRequest(`/api/auth/users/${id}/`, { method: "DELETE" });
