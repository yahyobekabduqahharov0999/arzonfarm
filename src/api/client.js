const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/").replace(/\/+$/, "");

const ACCESS_TOKEN_KEY = "arzonfarm_access_token";
const REFRESH_TOKEN_KEY = "arzonfarm_refresh_token";

export const tokenStorage = {
  getAccess: () => localStorage.getItem(ACCESS_TOKEN_KEY),
  getRefresh: () => localStorage.getItem(REFRESH_TOKEN_KEY),
  setTokens: ({ access, refresh }) => {
    if (access) localStorage.setItem(ACCESS_TOKEN_KEY, access);
    if (refresh) localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
  },
  clear: () => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  },
};

async function refreshAccessToken() {
  const refresh = tokenStorage.getRefresh();
  if (!refresh) return null;

  const response = await fetch(`${API_BASE_URL}/api/auth/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  if (!response.ok) {
    tokenStorage.clear();
    return null;
  }

  const data = await response.json();
  tokenStorage.setTokens({ access: data.access });
  return data.access;
}

export async function apiRequest(path, options = {}, retry = true) {
  const { body, headers = {}, ...rest } = options;
  const requestHeaders = new Headers(headers);

  if (body && !(body instanceof FormData) && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  const access = tokenStorage.getAccess();
  if (access) requestHeaders.set("Authorization", `Bearer ${access}`);

  const response = await fetch(`${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`, {
    ...rest,
    body: body instanceof FormData || typeof body === "string" ? body : body ? JSON.stringify(body) : undefined,
    headers: requestHeaders,
  });

  if (response.status === 401 && retry && tokenStorage.getRefresh()) {
    const newAccess = await refreshAccessToken();
    if (newAccess) return apiRequest(path, options, false);
  }

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      (typeof data === "object" && data?.detail) ||
      (typeof data === "object" && data?.message) ||
      (typeof data === "object"
        ? Object.entries(data)
            .map(([key, value]) => {
              const text = Array.isArray(value) ? value.join(", ") : String(value);
              return `${key}: ${text}`;
            })
            .join(" | ")
        : "") ||
      `API request failed with status ${response.status}`;

    const error = new Error(message);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export { API_BASE_URL };
