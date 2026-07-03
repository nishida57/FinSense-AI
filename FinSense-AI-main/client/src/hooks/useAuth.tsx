import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { authApi } from "../services/api";
import { User } from "../types";

/**
 * Authentication context value type.
 * Provides user state, loading state, and auth operations (login, register, logout).
 * Token is persisted to localStorage with key "finsense_token".
 */
type AuthContextValue = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("finsense_token");
    if (!token) {
      setLoading(false);
      return;
    }
    authApi
      .me()
      .then((res) => setUser(res.data))
      .catch(() => localStorage.removeItem("finsense_token"))
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      login: async (email, password) => {
        const { data } = await authApi.login({ email, password });
        localStorage.setItem("finsense_token", data.token);
        setUser(data.user);
      },
      register: async (name, email, password) => {
        const { data } = await authApi.register({ name, email, password });
        localStorage.setItem("finsense_token", data.token);
        setUser(data.user);
      },
      logout: () => {
        localStorage.removeItem("finsense_token");
        setUser(null);
      }
    }),
    [loading, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Hook to access authentication context.
 * Must be used within an AuthProvider component.
 * @throws Error if used outside AuthProvider
 * @returns AuthContextValue with user, loading state, and auth functions
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
};

