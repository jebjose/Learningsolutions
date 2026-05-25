import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UploadStatus = "idle" | "uploading" | "uploaded" | "error" | "canceled";

export interface Video {
  id: string;
  title: string;
  duration: string; // mm:ss or h:mm:ss
  description?: string;
  locked?: boolean;
  videoUrl?: string;
  videoName?: string;
  uploadProgress: number;
  uploadStatus: UploadStatus;
  errorMessage?: string;
}

export interface Course {
  title: string;
  subtitle: string;
  description: string;
  thumbnail?: string;
  category: string;
  level: 1 | 2 | 3;
  price: number; // INR
  isFree: boolean;
  language: string;
  tutorId?: string;
  published: boolean;
  videos: Video[];
  lastSavedAt?: number;
  dirty: boolean;
}

const uid = () => Math.random().toString(36).slice(2, 10);

const initialCourse: Course = {
  title: "",
  subtitle: "",
  description: "",
  category: "Ophthalmic Training",
  level: 1,
  price: 0,
  isFree: true,
  language: "Malayalam",
  published: false,
  videos: [],
  dirty: false,
};

interface CourseStore {
  course: Course;
  setCourseField: <K extends keyof Course>(key: K, value: Course[K]) => void;
  addVideo: () => void;
  updateVideoTitle: (videoId: string, title: string) => void;
  updateVideoDuration: (videoId: string, duration: string) => void;
  updateVideoDescription: (videoId: string, description: string) => void;
  toggleVideoLocked: (videoId: string) => void;
  deleteVideo: (videoId: string) => void;
  reorderVideos: (ids: string[]) => void;
  setVideoUpload: (videoId: string, patch: Partial<Video>) => void;
  markSaved: () => void;
  publish: () => void;
  reset: () => void;
  loadCourse: (data: Partial<Course>) => void;
}

export const useCourseStore = create<CourseStore>()(
  persist(
    (set) => ({
      course: initialCourse,
      setCourseField: (key, value) =>
        set((s) => ({ course: { ...s.course, [key]: value, dirty: true } })),
      addVideo: () =>
        set((s) => ({
          course: {
            ...s.course,
            dirty: true,
            videos: [
              ...s.course.videos,
              {
                id: uid(),
                title: `Video ${s.course.videos.length + 1}`,
                duration: "00:00",
                uploadProgress: 0,
                uploadStatus: "idle",
              },
            ],
          },
        })),
      updateVideoTitle: (videoId, title) =>
        set((s) => ({
          course: {
            ...s.course,
            dirty: true,
            videos: s.course.videos.map((v) => (v.id === videoId ? { ...v, title } : v)),
          },
        })),
      updateVideoDuration: (videoId, duration) =>
        set((s) => ({
          course: {
            ...s.course,
            dirty: true,
            videos: s.course.videos.map((v) => (v.id === videoId ? { ...v, duration } : v)),
          },
        })),
      updateVideoDescription: (videoId, description) =>
        set((s) => ({
          course: {
            ...s.course,
            dirty: true,
            videos: s.course.videos.map((v) => (v.id === videoId ? { ...v, description } : v)),
          },
        })),
      toggleVideoLocked: (videoId) =>
        set((s) => ({
          course: {
            ...s.course,
            dirty: true,
            videos: s.course.videos.map((v) =>
              v.id === videoId ? { ...v, locked: !v.locked } : v,
            ),
          },
        })),
      deleteVideo: (videoId) =>
        set((s) => ({
          course: {
            ...s.course,
            dirty: true,
            videos: s.course.videos.filter((v) => v.id !== videoId),
          },
        })),
      reorderVideos: (ids) =>
        set((s) => {
          const map = new Map(s.course.videos.map((v) => [v.id, v]));
          return {
            course: {
              ...s.course,
              dirty: true,
              videos: ids.map((id) => map.get(id)!).filter(Boolean),
            },
          };
        }),
      setVideoUpload: (videoId, patch) =>
        set((s) => ({
          course: {
            ...s.course,
            dirty: true,
            videos: s.course.videos.map((v) => (v.id === videoId ? { ...v, ...patch } : v)),
          },
        })),
      markSaved: () =>
        set((s) => ({ course: { ...s.course, dirty: false, lastSavedAt: Date.now() } })),
      publish: () =>
        set((s) => ({
          course: { ...s.course, published: true, dirty: false, lastSavedAt: Date.now() },
        })),
      reset: () => set({ course: initialCourse }),
      loadCourse: (data) =>
        set((s) => ({ course: { ...initialCourse, ...data, dirty: false } as Course })),
    }),
    { name: "course-builder-v2" },
  ),
);