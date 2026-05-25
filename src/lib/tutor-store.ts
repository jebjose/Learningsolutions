import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockTutors, type MockTutor } from "./admin-mock";

const uid = () => "t_" + Math.random().toString(36).slice(2, 9);

interface TutorStore {
  tutors: MockTutor[];
  addTutor: (data: Omit<MockTutor, "id">) => MockTutor;
  updateTutor: (id: string, data: Partial<MockTutor>) => void;
  deleteTutor: (id: string) => void;
  getTutor: (id?: string) => MockTutor | undefined;
}

export const useTutorStore = create<TutorStore>()(
  persist(
    (set, get) => ({
      tutors: mockTutors,
      addTutor: (data) => {
        const tutor: MockTutor = { id: uid(), ...data };
        set((s) => ({ tutors: [tutor, ...s.tutors] }));
        return tutor;
      },
      updateTutor: (id, data) =>
        set((s) => ({
          tutors: s.tutors.map((t) => (t.id === id ? { ...t, ...data } : t)),
        })),
      deleteTutor: (id) =>
        set((s) => ({ tutors: s.tutors.filter((t) => t.id !== id) })),
      getTutor: (id) => (id ? get().tutors.find((t) => t.id === id) : undefined),
    }),
    { name: "tutors-v1" },
  ),
);