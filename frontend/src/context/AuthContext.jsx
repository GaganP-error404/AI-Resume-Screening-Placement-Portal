import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loginRequest, registerRequest } from "../services/authService";

const AuthContext = createContext(null);

const STORAGE_KEY = "placement-portal-auth";

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (auth) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [auth]);

  const login = async (payload) => {
    setLoading(true);
    try {
      const response = await loginRequest(payload);
      setAuth(response);
      return response;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const response = await registerRequest(payload);
      setAuth(response);
      return response;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => setAuth(null);

  const value = useMemo(
    () => ({
      auth,
      token: auth?.token ?? null,
      user: auth
        ? {
            fullName: auth.fullName,
            email: auth.email,
            role: auth.role
          }
        : null,
      isAuthenticated: Boolean(auth?.token),
      loading,
      login,
      register,
      logout
    }),
    [auth, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }
  return context;
}
