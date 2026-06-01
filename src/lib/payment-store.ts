import { create } from "zustand";
import { persist } from "zustand/middleware";

export type PaymentStatus = "Pending" | "Approved" | "Rejected" | "Expired";

export interface PaymentRequest {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  courseId: string;
  courseTitle: string;
  amount: number;
  reference: string;
  note?: string;
  screenshot?: string; // data URL
  submittedAt: string; // ISO
  status: PaymentStatus;
  accessExpiresAt?: string; // ISO once approved
  accessDays?: number;
}

const uid = () => "pr_" + Math.random().toString(36).slice(2, 10);

interface State {
  requests: PaymentRequest[];
  submit: (
    data: Omit<PaymentRequest, "id" | "submittedAt" | "status">,
  ) => PaymentRequest;
  approve: (id: string, accessDays: number) => PaymentRequest | undefined;
  reject: (id: string) => void;
  extend: (id: string, days: number) => void;
  revoke: (id: string) => void;
  forStudent: (studentId: string) => PaymentRequest[];
}

export const usePaymentStore = create<State>()(
  persist(
    (set, get) => ({
      requests: [],
      submit: (data) => {
        const req: PaymentRequest = {
          ...data,
          id: uid(),
          submittedAt: new Date().toISOString(),
          status: "Pending",
        };
        set((s) => ({ requests: [req, ...s.requests] }));
        return req;
      },
      approve: (id, accessDays) => {
        let updated: PaymentRequest | undefined;
        set((s) => ({
          requests: s.requests.map((r) => {
            if (r.id !== id) return r;
            updated = {
              ...r,
              status: "Approved",
              accessDays,
              accessExpiresAt: new Date(Date.now() + accessDays * 86400000).toISOString(),
            };
            return updated;
          }),
        }));
        return updated;
      },
      reject: (id) =>
        set((s) => ({
          requests: s.requests.map((r) => (r.id === id ? { ...r, status: "Rejected" } : r)),
        })),
      extend: (id, days) =>
        set((s) => ({
          requests: s.requests.map((r) => {
            if (r.id !== id) return r;
            const base = r.accessExpiresAt && new Date(r.accessExpiresAt) > new Date()
              ? new Date(r.accessExpiresAt)
              : new Date();
            return {
              ...r,
              status: "Approved",
              accessExpiresAt: new Date(base.getTime() + days * 86400000).toISOString(),
              accessDays: (r.accessDays ?? 0) + days,
            };
          }),
        })),
      revoke: (id) =>
        set((s) => ({
          requests: s.requests.map((r) => (r.id === id ? { ...r, status: "Expired" } : r)),
        })),
      forStudent: (studentId) => get().requests.filter((r) => r.studentId === studentId),
    }),
    { name: "payment-requests-v1" },
  ),
);