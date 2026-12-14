import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { authApi, getStoredToken, setStoredToken } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => getStoredToken());
  const [loading, setLoading] = useState(Boolean(getStoredToken()));

  const clearSession = useCallback(() => {
    setStoredToken(null);
    setToken(null);
    setUser(null);
  }, []);

  // Restore the session from the stored token.
  useEffect(() => {
    let cancelled = false;

    if (!token) {
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    authApi
      .me()
      .then((response) => {
        if (!cancelled) setUser(response.data.data.user);
      })
      .catch(() => {
        if (!cancelled) clearSession();
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token, clearSession]);

  // The Axios interceptor fires this when the API rejects the token.
  useEffect(() => {
    const handler = () => clearSession();
    window.addEventListener("pujaguide:unauthorized", handler);
    return () => window.removeEventListener("pujaguide:unauthorized", handler);
  }, [clearSession]);

  const applySession = useCallback((payload) => {
    if (payload?.token) {
      setStoredToken(payload.token);
      setToken(payload.token);
    }
    if (payload?.user) setUser(payload.user);
  }, []);

  const login = useCallback(
    async (credentials) => {
      const response = await authApi.login(credentials);
      applySession(response.data.data);
      return response.data.data.user;
    },
    [applySession],
  );

  const register = useCallback(
    async (payload) => {
      const response = await authApi.register(payload);
      applySession(response.data.data);
      return response.data.data.user;
    },
    [applySession],
  );

  const loginWithGoogle = useCallback(
    async (credential) => {
      const response = await authApi.google(credential);
      applySession(response.data.data);
      return response.data.data.user;
    },
    [applySession],
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // A failed logout call must never block clearing the local session.
    }
    clearSession();
  }, [clearSession]);

  const updateUser = useCallback((nextUser) => {
    setUser((current) => (current ? { ...current, ...nextUser } : nextUser));
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(user && token),
      isAdmin: user?.role === "admin",
      login,
      register,
      loginWithGoogle,
      logout,
      updateUser,
      refresh: async () => {
        const response = await authApi.me();
        setUser(response.data.data.user);
        return response.data.data.user;
      },
    }),
    [user, token, loading, login, register, loginWithGoogle, logout, updateUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
