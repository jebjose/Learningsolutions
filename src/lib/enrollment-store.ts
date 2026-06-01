import { create } from "zustand";
import { persist } from "zustand/middleware";

export type EnrollmentStatus = "active" | "expired" | "revoked";
export type EnrollmentSource = "free" | "paid";

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  source: EnrollmentSource;
  enrolledAt: string; // ISO
  expiresAt?: string; // ISO (paid only)
  status: EnrollmentStatus;
}

const uid = () => "e_" + Math.random().toString(36).slice(2, 10);

interface State {
  enrollments: Enrollment[];
  enrollFree: (studentId: string, courseId: string) => Enrollment;
  enrollPaid: (studentId: string, courseId: string, accessDays: number) => Enrollment;
  extend: (id: string, days: number) => void;
  revoke: (id: string) => void;
  /** active enrollment for a specific student/course pair (auto-expires if past expiry) */
  forStudent: (studentId: string, courseId: string) => Enrollment | undefined;
  listForStudent: (studentId: string) => Enrollment[];
  countForStudent: (studentId: string) => { total: number; active: number; expired: number };
}

const isStillActive = (e: Enrollment) => {
  if (e.status !== "active") return false;
  if (!e.expiresAt) return true;
  return new Date(e.expiresAt).getTime() > Date.now();
};

export const useEnrollmentStore = create<State>()(
  persist(
    (set, get) => ({
      enrollments: [],
      enrollFree: (studentId, courseId) => {
        const existing = get().enrollments.find(
          (e) => e.studentId === studentId && e.courseId === courseId,
        );
        if (existing) return existing;
        const e: Enrollment = {
          id: uid(),
          studentId,
          courseId,
          source: "free",
          enrolledAt: new Date().toISOString(),
          status: "active",
        };
        set((s) => ({ enrollments: [e, ...s.enrollments] }));
        return e;
      },
      enrollPaid: (studentId, courseId, accessDays) => {
        const expiresAt = new Date(Date.now() + accessDays * 86400000).toISOString();
        const existing = get().enrollments.find(
          (e) => e.studentId === studentId && e.courseId === courseId,
        );
        if (existing) {
          const updated = { ...existing, expiresAt, status: "active" as const };
          set((s) => ({
            enrollments: s.enrollments.map((x) => (x.id === existing.id ? updated : x)),
          }));
          return updated;
        }
        const e: Enrollment = {
          id: uid(),
          studentId,
          courseId,
          source: "paid",
          enrolledAt: new Date().toISOString(),
          expiresAt,
          status: "active",
        };
        set((s) => ({ enrollments: [e, ...s.enrollments] }));
        return e;
      },
      extend: (id, days) =>
        set((s) => ({
          enrollments: s.enrollments.map((e) => {
            if (e.id !== id) return e;
            const base = e.expiresAt && new Date(e.expiresAt) > new Date() ? new Date(e.expiresAt) : new Date();
            return {
              ...e,
              status: "active",
              expiresAt: new Date(base.getTime() + days * 86400000).toISOString(),
            };
          }),
        })),
      revoke: (id) =>
        set((s) => ({
          enrollments: s.enrollments.map((e) => (e.id === id ? { ...e, status: "revoked" } : e)),
        })),
      forStudent: (studentId, courseId) => {
        const e = get().enrollments.find(
          (x) => x.studentId === studentId && x.courseId === courseId,
        );
        if (!e) return undefined;
        return isStillActive(e) ? e : { ...e, status: "expired" };
      },
      listForStudent: (studentId) =>
        get().enrollments.filter((e) => e.studentId === studentId),
      countForStudent: (studentId) => {
        const list = get().enrollments.filter((e) => e.studentId === studentId);
        const active = list.filter(isStillActive).length;
        return { total: list.length, active, expired: list.length - active };
      },
    }),
    { name: "enrollments-v1" },
  ),
);