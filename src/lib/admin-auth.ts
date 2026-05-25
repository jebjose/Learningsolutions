// import { create } from 'zustand'
// import { persist } from 'zustand/middleware'
// import axios from 'axios'

// const api = axios.create({ baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8080' })

// type User = {
//     id: string,
//     email: string,
//     name: string,
// }

// type LoginResult =
//  { ok: true } | { ok: false, error: string }

//  type AdminAuthState = {
//     user: User | null,
//     isAuthenticated: boolean,
//     login: (email: string, password: string) => Promise<LoginResult>,
//     logout: () => void,
// }

// export const useAdminAuth = create<AdminAuthState>()(
//     persist(
//         (set) => ({
//         user: null,
//         isAuthenticated: false,
//         login: async (
//             email, password
//         ): Promise<LoginResult> => {
//         try {
//         const { data } = await api.post('/api/auth/login', {
//              email, password 
//             })
//         localStorage.setItem('jwt', data.token)
//         set({
//              isAuthenticated: true,
//              user: data.user })
//         return { ok: true }
//         } catch (e : any) {
//         return {
//              ok: false, error: e.response?.data?.message ?? 'Login failed' }
//         }
//         },
//   logout: () => {
//     localStorage.removeItem('jwt')
//     set({ user: null, isAuthenticated: false })
//   },
// }), { name: 'admin-auth' }))

import { create } from "zustand";
import { persist } from "zustand/middleware";

type AdminUser = {
  email: string;
  name: string;
  avatar?: string;
};

type AdminAuthState = {
  user: AdminUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ ok: true } | { ok: false; error: string }>;
  logout: () => void;
};

const DEMO_EMAIL = "admin@demo.com";
const DEMO_PASSWORD = "admin123";

export const useAdminAuth = create<AdminAuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email, password) => {
        await new Promise((r) => setTimeout(r, 700));
        if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
          set({
            isAuthenticated: true,
            user: { email: DEMO_EMAIL, name: "Alex Admin" },
          });
          return { ok: true };
        }
        return { ok: false, error: "Invalid email or password" };
      },
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: "admin-auth" },
  ),
);

export const ADMIN_DEMO_CREDENTIALS = { email: DEMO_EMAIL, password: DEMO_PASSWORD };