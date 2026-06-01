import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Student = {
  id: string;
  name: string;
  email: string;
  phone?: string;
};

type Result = { ok: true } | { ok: false; error: string };

export type PendingSignup = {
  name: string;
  email: string;
  phone?: string;
  password: string;
  otp: string; // mock OTP
  sentAt: number;
};

interface StudentAuthState {
  user: Student | null;
  isAuthenticated: boolean;
  pending: PendingSignup | null;
  login: (email: string, password: string) => Promise<Result>;
  signup: (data: { name: string; email: string; phone?: string; password: string }) => Promise<Result>;
  requestSignup: (data: { name: string; email: string; phone?: string; password: string }) => Promise<Result>;
  resendOtp: () => Promise<Result>;
  verifyOtp: (code: string) => Promise<Result>;
  cancelPending: () => void;
  logout: () => void;
}

const DEMO = { email: "student@demo.com", password: "student123" };
const MOCK_OTP = "123456";

export const useStudentAuth = create<StudentAuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      pending: null,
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
      requestSignup: async ({ name, email, phone, password }) => {
        await new Promise((r) => setTimeout(r, 500));
        if (password.length < 6) return { ok: false, error: "Password too short" };
        set({
          pending: {
            name,
            email: email.trim().toLowerCase(),
            phone,
            password,
            otp: MOCK_OTP,
            sentAt: Date.now(),
          },
        });
        // In production: backend dispatches Gmail SMTP OTP. Demo OTP = 123456.
        return { ok: true };
      },
      resendOtp: async () => {
        await new Promise((r) => setTimeout(r, 400));
        set((s) =>
          s.pending
            ? { pending: { ...s.pending, otp: MOCK_OTP, sentAt: Date.now() } }
            : s,
        );
        return { ok: true };
      },
      verifyOtp: async (code) => {
        await new Promise((r) => setTimeout(r, 400));
        const p = (useStudentAuth.getState() as StudentAuthState).pending;
        if (!p) return { ok: false, error: "No pending signup" };
        if (code.trim() !== p.otp) return { ok: false, error: "Invalid OTP code" };
        set({
          isAuthenticated: true,
          pending: null,
          user: { id: "s_" + p.email, name: p.name, email: p.email, phone: p.phone },
        });
        return { ok: true };
      },
      cancelPending: () => set({ pending: null }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: "student-auth" },
  ),
);

export const STUDENT_DEMO = DEMO;
export const STUDENT_DEMO_OTP = MOCK_OTP;