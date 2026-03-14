import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api, setAuthToken } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      setAuthToken(token);
      localStorage.setItem("token", token);
      api
        .get("/auth/me")
        .then((res) => setUser(res.data.data.user))
        .catch(() => {
          setUser(null);
          setToken("");
          setAuthToken("");
          localStorage.removeItem("token");
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [token]);

  const register = async (payload) => {
    const res = await api.post("/auth/register", payload);
    const receivedToken = res.data.token;
    setToken(receivedToken);
    setUser(res.data.data.user);
    return res.data;
  };

  const login = async (payload) => {
    const res = await api.post("/auth/login", payload);
    const receivedToken = res.data.token;
    setToken(receivedToken);
    setUser(res.data.data.user);
    return res.data;
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      setUser(null);
      setToken("");
      setAuthToken("");
      localStorage.removeItem("token");
    }
  };

  const value = useMemo(
    () => ({ user, token, loading, register, login, logout, isAuthenticated: Boolean(user) }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
