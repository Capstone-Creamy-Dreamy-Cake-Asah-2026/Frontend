/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";
import api from "../services/api";

const STORAGE_KEY = "creemy_admin_session";
const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // export async function fetchOrderByCode(orderCode) {
  //   const cleanCode = orderCode.replace(/^#/, '').trim();
  //   const res = await api.get(`/orders/track/${encodeURIComponent(cleanCode)}`);
  //   return mapBackendOrderToFrontend(res.data?.data);
  // }

  const login = async ({ email, password }) => {
    try {
      const payload = { email, password };
      const res = await api.post("/auth/login", payload);
      const data = res.data?.data ?? res.data;
      const profile = data?.Profile ?? data?.profile ?? data;
      const token = data?.accessToken || data?.token;

      if (!token) {
        throw new Error("Token akses tidak ditemukan pada respons server.");
      }

      const session = {
        email: data.email || profile.email || email,
        name: data.fullName || profile.fullName || profile.full_name || "Admin",
        token,
        loggedInAt: new Date().toISOString(),
      };

      localStorage.setItem("accessToken", token); // <-- Tambahkan ini agar dibaca api.js
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      setAdmin(session);
      return session;
    } catch (error) {
      console.error("Login gagal:", error);
      const serverMessage = error?.response?.data?.message;
      throw new Error(serverMessage || error?.message || "Gagal masuk ke dashboard admin.");
    }
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem(STORAGE_KEY);
    setAdmin(null);
  };

  return (
    <AdminAuthContext.Provider
      value={{ admin, isAuthenticated: Boolean(admin), login, logout }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx)
    throw new Error("useAdminAuth harus digunakan di dalam AdminAuthProvider");
  return ctx;
}
