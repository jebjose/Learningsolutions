import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft, CheckCircle, PlayCircle, Lock, Star, Users, Pencil,
  Award, Infinity as InfinityIcon, Clock, Video as VideoIcon, Globe,
} from "lucide-react";
import { formatINR, formatVideoTotal, mockCourses } from "@/lib/admin-mock";

export const Route = createFileRoute("/admin/_layout/courses/$courseId/")({
  component: CourseDetailPage,
});

function CourseDetailPage() {
  const { courseId } = Route.useParams();
  const course = mockCourses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <div>
        <PageHeader
          title="Course not found"
          description="The course you're looking for doesn't exist."
          actions={
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/courses"><ArrowLeft className="mr-1 h-4 w-4" />All courses</Link>
            </Button>
          }
        />
        <Card className="p-12 text-center text-sm text-muted-foreground">
          No course matches id <span className="font-mono">{courseId}</span>.
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Course preview"
        description="How this course appears to students."
        actions={
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/courses"><ArrowLeft className="mr-1 h-4 w-4" />All courses</Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link to="/courses/$courseId" params={{ courseId: course.id }} target="_blank">
                Open student view
              </Link>
            </Button>
            <Button size="sm" asChild>
              <Link to="/admin/courses/$courseId/edit" params={{ courseId: course.id }}>
                <Pencil className="mr-1 h-4 w-4" />Edit course
              </Link>
            </Button>
          </div>
        }
      />

      {/* Hero */}
      <Card className="grid gap-6 overflow-hidden p-6 md:grid-cols-[1fr_360px] md:p-8">
        <div className="space-y-4">
          <div className="text-xs text-muted-foreground">
            <Link to="/admin/courses" className="hover:text-foreground">Courses</Link>
            <span className="mx-1.5">/</span>
            <span>{course.title}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {course.isFree ? (
              <Badge className="bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/15">FREE</Badge>
            ) : (
              <Badge>{formatINR(course.price)}</Badge>
            )}
          </div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{course.title}</h1>
          <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
            {course.shortDescription}
          </p>
          <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <Meta icon={<Globe className="h-4 w-4" />} label="Language" value={course.language} />
            <Meta icon={<VideoIcon className="h-4 w-4" />} label="Videos" value={String(course.videos.length)} />
            <Meta icon={<Clock className="h-4 w-4" />} label="Duration" value={formatVideoTotal(course.videos)} />
            <Meta icon={<Users className="h-4 w-4" />} label="Students" value={course.students.toLocaleString()} />
          </div>
          <div className="flex items-center gap-3 pt-2">
            <img src={course.instructorAvatar} alt={course.instructor} className="h-10 w-10 rounded-full object-cover" />
            <div className="text-sm">
              <div className="font-medium">{course.instructor}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {course.rating} · {course.reviews} reviews
              </div>
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border bg-muted shadow-sm">
          <div className="relative aspect-video">
            <img src={course.thumbnail} alt={course.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40" />
            <div className="absolute inset-0 flex items-center justify-center">
              <PlayCircle className="h-16 w-16 text-white/90" />
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-lg font-semibold">What you'll learn</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {course.whatYouLearn.map((l) => (
                <div key={l} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span className="text-foreground">{l}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="text-lg font-semibold">Course content</h2>
              <p className="text-xs text-muted-foreground">
                {course.videos.length} videos · {formatVideoTotal(course.videos)}
              </p>
            </div>
            <ul className="divide-y rounded-lg border">
              {course.videos.map((vid, i) => (
                <li key={vid.id}>
                  {vid.locked ? (
                    <div className="flex items-center justify-between px-4 py-3 text-sm opacity-70">
                      <div className="flex min-w-0 items-center gap-3">
                        <Lock className="h-4 w-4 shrink-0 text-muted-foreground" />
                        <span className="w-6 tabular-nums text-xs text-muted-foreground">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="truncate text-foreground">{vid.title}</span>
                      </div>
                      <span className="ml-3 shrink-0 text-xs text-muted-foreground">{vid.duration}</span>
                    </div>
                  ) : (
                    <Link
                      to="/learn/course/$courseId/video/$videoId"
                      params={{ courseId: course.id, videoId: vid.id }}
                      className="flex items-center justify-between px-4 py-3 text-sm transition hover:bg-muted/40"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <PlayCircle className="h-4 w-4 shrink-0 text-accent" />
                        <span className="w-6 tabular-nums text-xs text-muted-foreground">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="truncate text-foreground">{vid.title}</span>
                      </div>
                      <span className="ml-3 shrink-0 text-xs text-muted-foreground">{vid.duration}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold">About this course</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{course.description}</p>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold">Instructor</h2>
            <div className="mt-4 flex items-start gap-4">
              <img src={course.instructorAvatar} alt={course.instructor} className="h-16 w-16 rounded-full object-cover" />
              <div className="space-y-1">
                <div className="font-semibold">{course.instructor}</div>
                <div className="text-xs text-muted-foreground">
                  {course.instructorCourses} courses · {course.rating}★
                </div>
                <p className="pt-2 text-sm text-muted-foreground">{course.instructorBio}</p>
              </div>
            </div>
          </Card>
        </div>

        <div>
          <Card className="sticky top-6 overflow-hidden p-0">
            <img src={course.thumbnail} alt={course.title} className="aspect-video w-full object-cover" />
            <div className="space-y-4 p-5">
              <div className="text-2xl font-bold">
                {course.isFree ? "Free" : formatINR(course.price)}
              </div>
              <Button className="w-full">{course.isFree ? "Start Learning" : "Enroll Now"}</Button>
              <div className="border-t pt-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  This course includes
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2"><VideoIcon className="h-4 w-4 text-accent" />{course.videos.length} on-demand videos</li>
                  <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-accent" />{formatVideoTotal(course.videos)} of content</li>
                  <li className="flex items-center gap-2"><Award className="h-4 w-4 text-accent" />Certificate of completion</li>
                  <li className="flex items-center gap-2"><InfinityIcon className="h-4 w-4 text-accent" />Lifetime access</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Meta({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-card p-3">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        {icon}
        <span>{label}</span>
      </div>
      <div className="mt-1 text-sm font-semibold">{value}</div>
    </div>
  );
}