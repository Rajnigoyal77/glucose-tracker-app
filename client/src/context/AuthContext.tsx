import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import API from "../services/api";
import type { User } from "../types";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("sweetyToken");
    const savedUser = localStorage.getItem("sweetyUser");

    if (!token || !savedUser) {
      setLoading(false);
      return;
    }

    try {
      setUser(JSON.parse(savedUser) as User);
      API.get("/readings")
        .catch(() => {
          localStorage.removeItem("sweetyToken");
          localStorage.removeItem("sweetyUser");
          setUser(null);
        })
        .finally(() => setLoading(false));
    } catch {
      localStorage.removeItem("sweetyToken");
      localStorage.removeItem("sweetyUser");
      setLoading(false);
    }
  }, []);

  function login(userData: User, token: string) {
    localStorage.setItem("sweetyToken", token);
    localStorage.setItem("sweetyUser", JSON.stringify(userData));
    setUser(userData);
  }

  function logout() {
    localStorage.removeItem("sweetyToken");
    localStorage.removeItem("sweetyUser");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
