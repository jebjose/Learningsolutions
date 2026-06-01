import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Student = {
  id: string;
  name: string;
  email: string;
  phone?: string;
};

type Result = { ok: true } | { ok: false; error: string };

interface StudentAuthState {
  hydrated?: boolean;
  user: Student | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<Result>;
  signup: (data: { name: string; email: string; phone?: string; password: string }) => Promise<Result>;
  logout: () => void;
}

const DEMO = { email: "student@demo.com", password: "student123" };

export const useStudentAuth = create<StudentAuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      hydrated: false,
      login: async (email, password) => {
        await new Promise((r) => setTimeout(r, 500));
        const e = email.trim().toLowerCase();
        if ((e === DEMO.email && password === DEMO.password) || password.length >= 6) {
          set({
            isAuthenticated: true,
            user: { id: "s_" + e, name: e.split("@")[0], email: e },
          });
          return { ok: true };
        }
        return { ok: false, error: "Invalid email or password" };
      },
      signup: async ({ name, email, phone, password }) => {
        await new Promise((r) => setTimeout(r, 600));
        if (password.length < 6) return { ok: false, error: "Password too short" };
        set({
          isAuthenticated: true,
          user: { id: "s_" + email.toLowerCase(), name, email: email.toLowerCase(), phone },
        });
        return { ok: true };
      },
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: "student-auth",
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.hydrated = true;
        }
     },
    }
  ),
);

export const STUDENT_DEMO = DEMO;