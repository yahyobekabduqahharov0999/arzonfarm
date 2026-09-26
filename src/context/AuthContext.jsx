import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  getProfile,
  login as loginApi,
  logout as logoutApi,
  updateProfile as updateProfileApi,
} from "../api";
import { tokenStorage } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    if (!tokenStorage.getAccess()) {
      setUser(null);
      return null;
    }

    try {
      const profile = await getProfile();
      setUser(profile);
      return profile;
    } catch {
      logoutApi();
      setUser(null);
      return null;
    }
  }, []);

  useEffect(() => {
    refreshProfile().finally(() => setLoading(false));
  }, [refreshProfile]);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      async login(phoneNumber, password) {
        await loginApi(phoneNumber, password);
        return refreshProfile();
      },
      async updateProfile(payload) {
        const updated = await updateProfileApi(payload);
        const profile = await getProfile().catch(() => ({ ...(user || {}), ...updated }));
        setUser(profile);
        return profile;
      },
      logout() {
        logoutApi();
        setUser(null);
      },
      refreshProfile,
    }),
    [user, loading, refreshProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
