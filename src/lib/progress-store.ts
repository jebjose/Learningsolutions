import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ProgressState {
  completed: Record<string, string[]>; // courseId -> videoIds
  toggle: (courseId: string, videoId: string) => void;
  isComplete: (courseId: string, videoId: string) => boolean;
  countCompleted: (courseId: string) => number;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      completed: {},
      toggle: (courseId, videoId) =>
        set((s) => {
          const list = s.completed[courseId] ?? [];
          const next = list.includes(videoId)
            ? list.filter((v) => v !== videoId)
            : [...list, videoId];
          return { completed: { ...s.completed, [courseId]: next } };
        }),
      isComplete: (courseId, videoId) =>
        (get().completed[courseId] ?? []).includes(videoId),
      countCompleted: (courseId) => (get().completed[courseId] ?? []).length,
    }),
    { name: "lesson-progress-v1" },
  ),
);