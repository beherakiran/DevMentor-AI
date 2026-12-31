"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { api, ApiError } from "@/lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 
  const hasCheckedAuth = useRef(false);

  useEffect(() => {
    if (hasCheckedAuth.current) return;
    hasCheckedAuth.current = true;

    async function restoreUser() {
      try {
        const data = await api.get("/api/auth/me");
        setUser(data.user);
      } catch (err) {
        if (!isUnauthorized(err)) setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    restoreUser();
  }, []);

  async function login(email, password) {
    setError(null);
    try {
      const data = await api.post("/api/auth/login", { email, password });
      setUser(data.user);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function register(name, email, password) {
    setError(null);
    try {
      const data = await api.post("/api/auth/register", {
        name,
        email,
        password,
      });
      setUser(data.user);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function logout() {
    setError(null);
    try {
      await api.post("/api/auth/logout");
    } catch (err) {
     
      if (!isUnauthorized(err)) {
        setError(err.message);
        return false;
      }
    }
    setUser(null);
    return true;
  }

  const value = { user, loading, error, login, register, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}

function isUnauthorized(err) {
  return err instanceof ApiError && err.status === 401;
}
