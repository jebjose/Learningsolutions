import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ChevronLeft, ChevronRight, CheckCircle2, Circle, Lock } from "lucide-react";
import { mockCourses, getTutorById, type MockCourse, type CourseVideo } from "@/lib/admin-mock";
import { useTutorStore } from "@/lib/tutor-store";
import { useProgressStore } from "@/lib/progress-store";
import { VideoPlayer } from "@/components/learn/VideoPlayer";
import { LessonPlaylist } from "@/components/learn/LessonPlaylist";

export const Route = createFileRoute("/learn/course/$courseId/video/$videoId")({
  loader: ({ params }) => {
    const course = mockCourses.find((c) => c.id === params.courseId);
    if (!course) throw notFound();
    const video = course.videos.find((v) => v.id === params.videoId) ?? course.videos[0];
    return { course, video };
  },
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center bg-background">
      <div className="text-center">
        <h1 className="text-xl font-semibold">Lesson not found</h1>
        <Button asChild className="mt-4">
          <Link to="/courses">Browse courses</Link>
        </Button>
      </div>
    </div>
  ),
  component: LearnPage,
});

const EMPTY_COMPLETED_IDS: string[] = [];

function LearnPage() {
  const { course, video } = Route.useLoaderData() as { course: MockCourse; video: CourseVideo };
  const navigate = useNavigate();
  const tutorFromStore = useTutorStore((s) => s.getTutor(course.tutorId));
  const tutor = tutorFromStore ?? getTutorById(course.tutorId);
  const completedForCourse = useProgressStore((s) => s.completed[course.id]);
  const completed = completedForCourse ?? EMPTY_COMPLETED_IDS;
  const toggle = useProgressStore((s) => s.toggle);
  const isComplete = completed.includes(video.id);

  const idx = course.videos.findIndex((v) => v.id === video.id);
  const prev = course.videos[idx - 1];
  const next = course.videos[idx + 1];

  const goTo = (videoId: string) =>
    navigate({ to: "/learn/course/$courseId/video/$videoId", params: { courseId: course.id, videoId } });

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Button asChild variant="ghost" size="sm">
            <Link to="/courses/$courseId" params={{ courseId: course.id }}>
              <ArrowLeft className="mr-1 h-4 w-4" />Back to course
            </Link>
          </Button>
          <div className="min-w-0 truncate text-sm font-medium">{course.title}</div>
          <Badge variant="secondary" className="hidden sm:inline-flex">Level {course.level}</Badge>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          {video.locked ? (
            <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-xl border bg-muted/40 text-center">
              <Lock className="h-10 w-10 text-muted-foreground" />
              <div>
                <p className="font-medium">This lesson is locked</p>
                <p className="text-sm text-muted-foreground">Enroll in this course to unlock all videos.</p>
              </div>
              <Button asChild>
                <Link to="/courses/$courseId" params={{ courseId: course.id }}>Unlock course</Link>
              </Button>
            </div>
          ) : (
            <VideoPlayer
              src={video.videoUrl}
              poster={course.thumbnail}
              onEnded={() => {
                if (!isComplete) toggle(course.id, video.id);
                if (next && !next.locked) goTo(next.id);
              }}
            />
          )}

          <div>
            <h1 className="text-2xl font-bold tracking-tight">{video.title}</h1>
            <p className="mt-1 text-xs text-muted-foreground">
              Lesson {idx + 1} of {course.videos.length} · {video.duration}
            </p>
            {video.description && (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{video.description}</p>
            )}

            {tutor && (
              <div className="mt-4 flex items-center gap-3 rounded-lg border bg-card p-3">
                <img src={tutor.photo} alt={tutor.name} className="h-10 w-10 rounded-full object-cover" />
                <div className="text-sm">
                  <div className="font-medium">{tutor.name}</div>
                  <div className="text-xs text-muted-foreground">{tutor.designation}</div>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t pt-4">
            <Button
              variant="outline"
              size="sm"
              disabled={!prev}
              onClick={() => prev && goTo(prev.id)}
            >
              <ChevronLeft className="mr-1 h-4 w-4" />Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={!next}
              onClick={() => next && goTo(next.id)}
            >
              Next<ChevronRight className="ml-1 h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant={isComplete ? "secondary" : "default"}
              onClick={() => toggle(course.id, video.id)}
            >
              {isComplete ? (
                <><CheckCircle2 className="mr-1 h-4 w-4" />Completed</>
              ) : (
                <><Circle className="mr-1 h-4 w-4" />Mark as complete</>
              )}
            </Button>
            {next && (
              <Button size="sm" className="ml-auto" onClick={() => goTo(next.id)}>
                Continue learning<ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <LessonPlaylist
          courseId={course.id}
          videos={course.videos}
          activeId={video.id}
          completedIds={completed}
        />
      </main>
    </div>
  );
}