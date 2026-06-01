import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, BookOpen, CheckCircle2, Clock, PlayCircle } from "lucide-react";
import { mockCourses } from "@/lib/admin-mock";
import { useStudentAuth } from "@/lib/student-auth";
import { useEnrollmentStore } from "@/lib/enrollment-store";
import { useProgressStore } from "@/lib/progress-store";

export const Route = createFileRoute("/_student/my-courses")({
  head: () => ({ meta: [{ title: "My Courses — Iris Academy" }] }),
  component: MyCoursesPage,
});

type Enrollment = ReturnType<
  typeof useEnrollmentStore.getState
>["enrollments"][number];

type Course = (typeof mockCourses)[number];

type Video = Course["videos"][number];

type CourseItem = {
  e: Enrollment;
  c: Course;
  active: boolean;
  pct: number;
  done: number;
  total: number;
  lastLesson: Video;
};

function MyCoursesPage() {
  const user = useStudentAuth((s) => s.user)!;
  const allEnrollments = useEnrollmentStore((s) => s.enrollments);
  const enrollments = useMemo(
    () => allEnrollments.filter((e) => e.studentId === user.id),
    [allEnrollments, user.id],
  );
  const completed = useProgressStore((s) => s.completed);

  const [q, setQ] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("all");

  const items = useMemo(
    () =>
      enrollments
        .map((e) => {
          const c = mockCourses.find((c) => c.id === e.courseId);
          if (!c) return null;
          const active = e.status === "active" && (!e.expiresAt || new Date(e.expiresAt) > new Date());
          const total = c.videos.length;
          const done = (completed[c.id] ?? []).length;
          const pct = total ? Math.round((done / total) * 100) : 0;
          const lastIdx = Math.min(done, total - 1);
          return { e, c, active, pct, done, total, lastLesson: c.videos[lastIdx] ?? c.videos[0] };
        })
        .filter((item): item is CourseItem => item !== null),
    [enrollments, completed],
  );

  const filtered = items.filter((x) => {
    if (levelFilter !== "all" && String(x.c.level) !== levelFilter) return false;
    if (q && !x.c.title.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });
  const inProgress = filtered.filter((x) => x.pct < 100);
  const done = filtered.filter((x) => x.pct === 100);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight md:text-2xl">My Courses</h2>
          <p className="text-sm text-muted-foreground">All your enrolled learning, in one place.</p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link to="/courses">Browse catalog</Link>
        </Button>
      </div>

      <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search your courses…"
            className="pl-9"
          />
        </div>
        <Select value={levelFilter} onValueChange={setLevelFilter}>
          <SelectTrigger className="sm:w-44"><SelectValue placeholder="Level" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All levels</SelectItem>
            <SelectItem value="1">Level 1</SelectItem>
            <SelectItem value="2">Level 2</SelectItem>
            <SelectItem value="3">Level 3</SelectItem>
          </SelectContent>
        </Select>
      </Card>

      <Tabs defaultValue="in-progress" className="space-y-4">
        <TabsList>
          <TabsTrigger value="in-progress">In Progress ({inProgress.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({done.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="in-progress">
          <Grid list={inProgress} emptyText="Nothing in progress yet." />
        </TabsContent>
        <TabsContent value="completed">
          <Grid list={done} emptyText="No completed courses yet." />
        </TabsContent>
      </Tabs>
    </div>
  );
}

type GridProps = {
  list: CourseItem[];
  emptyText: string;
};

function Grid({ list, emptyText }: GridProps) {
  if (list.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-3 p-10 text-center">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-muted">
          <BookOpen className="h-5 w-5 text-muted-foreground" />
        </div>
        <p className="text-sm text-muted-foreground">{emptyText}</p>
      </Card>
    );
  }
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((x) => (
        <Card key={x.c.id} className="group flex flex-col overflow-hidden rounded-xl p-0 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="relative aspect-video overflow-hidden bg-muted">
            <img src={x.c.thumbnail} alt={x.c.title} className="h-full w-full object-cover transition group-hover:scale-105" />
            <Badge className="absolute left-3 top-3" variant="secondary">Level {x.c.level}</Badge>
            {x.pct === 100 ? (
              <Badge className="absolute right-3 top-3 bg-emerald-500 text-white hover:bg-emerald-500">
                <CheckCircle2 className="mr-1 h-3 w-3" /> Completed
              </Badge>
            ) : !x.active ? (
              <Badge className="absolute right-3 top-3" variant="destructive">Expired</Badge>
            ) : null}
          </div>
          <div className="flex flex-1 flex-col p-4">
            <h4 className="line-clamp-2 text-sm font-semibold leading-snug">{x.c.title}</h4>
            <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Clock className="h-3 w-3" /> {x.lastLesson.title}
            </div>
            <div className="mt-3">
              <Progress value={x.pct} className="h-1.5" />
              <p className="mt-1.5 text-[11px] text-muted-foreground">{x.pct}% · {x.done}/{x.total} lessons</p>
            </div>
            <Button asChild size="sm" className="mt-4 w-full" disabled={!x.active}>
              <Link
                to="/learn/course/$courseId/video/$videoId"
                params={{ courseId: x.c.id, videoId: x.lastLesson.id }}
              >
                <PlayCircle className="mr-1.5 h-4 w-4" />
                {x.pct === 100 ? "Review" : "Continue learning"}
              </Link>
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}