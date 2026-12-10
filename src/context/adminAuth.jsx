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
      const data = res.data;

      // const validEmail = import.meta.env.VITE_ADMIN_EMAIL || "admin@gmail.com";
      // const validPassword = import.meta.env.VITE_ADMIN_PASSWORD || "admin123";

      // if (
      //   email.trim().toLowerCase() !== validEmail.toLowerCase() ||
      //   password !== validPassword
      // ) {
      //   throw new Error("Email atau kata sandi admin tidak sesuai.");
      // }

      const session = {
        email: data.email,
        name: data.fullName,
        token: data.accessToken,
        loggedInAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      setAdmin(session);
      return session;
    } catch (error) {
      console.log(error);
    } // Sementara memakai validasi lokal; nanti tinggal ganti dengan axios.post('/api/admin/login')
  };

  const logout = () => {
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
