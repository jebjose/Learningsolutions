import { useMemo } from "react";
import { Link } from "@tanstack/react-router";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

import {
  ArrowRight,
  BookOpen,
  PlayCircle,
} from "lucide-react";

import {
  mockCourses,
} from "@/lib/admin-mock";

import { useStudentAuth } from "@/lib/student-auth";

import { useEnrollmentStore } from "@/lib/enrollment-store";

import { useProgressStore } from "@/lib/progress-store";

type Course = (typeof mockCourses)[number];

type Video = Course["videos"][number];

type Enrollment = ReturnType<
  typeof useEnrollmentStore.getState
>["enrollments"][number];

type EnrolledCourse = {
  e: Enrollment;
  c: Course;
  active: boolean;
  pct: number;
  done: number;
  total: number;
  lastLesson: Video;
};

export default function DashboardPage() {
  const user = useStudentAuth((s) => s.user)!;

  const allEnrollments = useEnrollmentStore(
    (s) => s.enrollments,
  );

  const completed = useProgressStore(
    (s) => s.completed,
  );

  const enrolled = useMemo(
    () =>
      allEnrollments
        .filter((e) => e.studentId === user.id)
        .map((e) => {
          const c = mockCourses.find(
            (c) => c.id === e.courseId,
          );

          if (!c) return null;

          const active =
            e.status === "active" &&
            (!e.expiresAt ||
              new Date(e.expiresAt) >
                new Date());

          const total = c.videos.length;

          const done =
            (completed[c.id] ?? []).length;

          const pct = total
            ? Math.round(
                (done / total) * 100,
              )
            : 0;

          const lastIdx = Math.min(
            done,
            total - 1,
          );

          const lastLesson =
            c.videos[lastIdx] ??
            c.videos[0];

          return {
            e,
            c,
            active,
            pct,
            done,
            total,
            lastLesson,
          };
        })
        .filter(Boolean) as EnrolledCourse[],
    [allEnrollments, completed, user.id],
  );

  const activeCount = enrolled.filter(
    (x) => x.active,
  ).length;

  const inProgress = enrolled.filter(
    (x) =>
      x.active &&
      x.pct > 0 &&
      x.pct < 100,
  ).length;

  const completedCount = enrolled.filter(
    (x) => x.pct === 100,
  ).length;

  const continueCard =
    enrolled.find(
      (x) =>
        x.active && x.pct < 100,
    ) ??
    enrolled.find((x) => x.active);

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-accent/15 via-background to-background p-6 shadow-sm md:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1 text-xs text-muted-foreground">
              Welcome back
            </div>

            <h2 className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">
              Hello,{" "}
              {user.name
                .charAt(0)
                .toUpperCase() +
                user.name.slice(1)}{" "}
            </h2>

            <p className="mt-2 max-w-md text-sm text-muted-foreground md:text-base">
              {enrolled.length === 0
                ? "You haven't enrolled in any course yet. Browse the catalog to get started."
                : `You have ${activeCount} active course${
                    activeCount === 1
                      ? ""
                      : "s"
                  } and ${inProgress} in progress. Keep going!`}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {continueCard ? (
                <Button asChild>
                  <Link
                    to="/learn/course/$courseId/video/$videoId"
                    params={{
                      courseId:
                        continueCard.c.id,
                      videoId:
                        continueCard
                          .lastLesson.id,
                    }}
                  >
                    <PlayCircle className="mr-1.5 h-4 w-4" />
                    Continue Learning
                  </Link>
                </Button>
              ) : (
                <Button asChild>
                  <Link to="/courses">
                    Browse courses
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              )}

              <Button
                asChild
                variant="outline"
              >
                <Link to="/my-courses">
                  View my courses
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Stat
              label="Enrolled"
              value={enrolled.length}
            />

            <Stat
              label="In progress"
              value={inProgress}
            />

            <Stat
              label="Completed"
              value={completedCount}
            />
          </div>
        </div>
      </section>


      <section>
        <div className="flex items-end justify-between">
          <div>
            <h3 className="text-lg font-bold tracking-tight md:text-xl">
              Enrolled Courses
            </h3>

            <p className="text-xs text-muted-foreground md:text-sm">
              Pick up where you left off
            </p>
          </div>

          <Button
            asChild
            variant="ghost"
            size="sm"
            className="text-accent"
          >
            <Link to="/my-courses">
              View all
              <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        {enrolled.length === 0 ? (
          <Card className="mt-4 flex flex-col items-center justify-center gap-3 p-10 text-center">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-muted">
              <BookOpen className="h-5 w-5 text-muted-foreground" />
            </div>

            <div>
              <p className="font-medium">
                No enrolled courses yet
              </p>

              <p className="text-sm text-muted-foreground">
                Browse the catalog and start learning today.
              </p>
            </div>

            <Button asChild>
              <Link to="/courses">
                Browse catalog
              </Link>
            </Button>
          </Card>
        ) : (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {enrolled
              .slice(0, 6)
              .map((x) => (
                <CourseCard
                  key={x.c.id}
                  {...x}
                />
              ))}
          </div>
        )}
      </section>
    </div>
  );
}

function Stat({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <Card className="flex flex-col items-center justify-center gap-1 rounded-2xl border bg-card/80 p-4 shadow-sm backdrop-blur">
      <span className="text-2xl font-bold tabular-nums text-accent">
        {value}
      </span>

      <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
    </Card>
  );
}

function CourseCard({
  c,
  active,
  pct,
  done,
  total,
  lastLesson,
}: EnrolledCourse) {
  return (
    <Card className="group flex flex-col overflow-hidden rounded-xl p-0 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-video overflow-hidden bg-muted">
        <img
          src={c.thumbnail}
          alt={c.title}
          className="h-full w-full object-cover transition group-hover:scale-105"
        />

        <Badge
          className="absolute left-3 top-3"
          variant="secondary"
        >
          Level {c.level}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h4 className="line-clamp-2 text-sm font-semibold leading-snug">
          {c.title}
        </h4>

        <div className="mt-3">
          <Progress
            value={pct}
            className="h-1.5"
          />

          <p className="mt-1.5 text-[11px] text-muted-foreground">
            {pct}% · {done}/{total} lessons
          </p>
        </div>

        <Button
          asChild
          size="sm"
          className="mt-4 w-full"
          disabled={!active}
        >
          <Link
            to="/learn/course/$courseId/video/$videoId"
            params={{
              courseId: c.id,
              videoId: lastLesson.id,
            }}
          >
            {active
              ? "Continue"
              : "Expired"}
          </Link>
        </Button>
      </div>
    </Card>
  );
}