import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft, CheckCircle, ChevronDown, ChevronUp, Clock, Globe,
  Infinity as InfinityIcon, Lock, PlayCircle, Star, Users, Video as VideoIcon, Award,
  CalendarDays, Radio,
} from "lucide-react";
import { toast } from "sonner";
import { formatINR, formatVideoTotal, mockCourses } from "@/lib/admin-mock";
import { PublicHeader, PublicFooter } from "./courses";
import type { MockCourse } from "@/lib/admin-mock";

export const Route = createFileRoute("/courses/$courseId")({
  loader: ({ params }) => {
    const course = mockCourses.find((c) => c.id === params.courseId);
    if (!course) throw notFound();
    return { course };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.course.title} — Ophthalmic Academy` },
          { name: "description", content: loaderData.course.shortDescription },
          { property: "og:title", content: loaderData.course.title },
          { property: "og:description", content: loaderData.course.shortDescription },
          { property: "og:image", content: loaderData.course.thumbnail },
          { name: "twitter:image", content: loaderData.course.thumbnail },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">Course not found</h1>
        <Button asChild className="mt-6">
          <Link to="/courses"><ArrowLeft className="mr-1 h-4 w-4" />Back to courses</Link>
        </Button>
      </div>
    </div>
  ),
  component: CourseDetailPublic,
});

function CourseDetailPublic() {
  const { course } = Route.useLoaderData() as { course: MockCourse };
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />

      {/* Hero */}
      <section className="border-b">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-[1.2fr_1fr] md:py-12">
          {/* Left */}
          <div className="space-y-4">
            <nav className="text-xs text-muted-foreground">
              <Link to="/courses" className="hover:text-foreground">Courses</Link>
              <span className="mx-1.5">/</span>
              <span className="text-foreground">{course.title}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              {course.isFree ? (
                <Badge className="bg-emerald-500 text-white hover:bg-emerald-500">FREE</Badge>
              ) : (
                <Badge>{formatINR(course.price)}</Badge>
              )}
            </div>

            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{course.title}</h1>

            <p className="text-sm text-muted-foreground md:text-base">
              {course.shortDescription}
            </p>
            {showMore && (
              <p className="text-sm leading-relaxed text-muted-foreground">
                {course.description}
              </p>
            )}
            <button
              type="button"
              onClick={() => setShowMore((v) => !v)}
              className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
            >
              {showMore ? (<>View less <ChevronUp className="h-3.5 w-3.5" /></>) : (<>View more <ChevronDown className="h-3.5 w-3.5" /></>)}
            </button>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              <Meta icon={<Globe className="h-4 w-4" />} label="Language" value={course.language} />
              <Meta icon={<VideoIcon className="h-4 w-4" />} label="Videos" value={String(course.videos.length)} />
              <Meta icon={<Clock className="h-4 w-4" />} label="Duration" value={formatVideoTotal(course.videos)} />
              <Meta icon={<Users className="h-4 w-4" />} label="Students" value={course.students.toLocaleString()} />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <img src={course.instructorAvatar} alt={course.instructor}
                className="h-10 w-10 rounded-full object-cover" />
              <div className="text-sm">
                <div className="font-medium">{course.instructor}</div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {course.rating} · {course.reviews} reviews
                </div>
              </div>
            </div>

            <div className="hidden gap-3 pt-3 md:flex">
              <Button
                size="lg"
                onClick={() =>
                  toast.success(course.isFree ? "Enrolled — happy learning!" : "Proceeding to checkout…")
                }
              >
                {course.isFree ? "Start Learning" : "Enroll Now"}
              </Button>
            </div>
          </div>

          {/* Right — preview card */}
          <div>
            <Card className="overflow-hidden p-0 shadow-lg">
              <div className="relative aspect-video bg-muted">
                <img src={course.thumbnail} alt={course.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <PlayCircle className="h-16 w-16 text-white/90 transition hover:scale-110" />
                </div>
              </div>
              <div className="space-y-4 p-5">
                <div className="text-3xl font-bold">
                  {course.isFree ? "Free" : formatINR(course.price)}
                </div>
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() =>
                    toast.success(course.isFree ? "Enrolled — happy learning!" : "Proceeding to checkout…")
                  }
                >
                  {course.isFree ? "Start Learning" : "Enroll Now"}
                </Button>
                <ul className="space-y-2 border-t pt-4 text-sm">
                  <li className="flex items-center gap-2"><VideoIcon className="h-4 w-4 text-accent" />{course.videos.length} on-demand videos</li>
                  <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-accent" />{formatVideoTotal(course.videos)} of content</li>
                  <li className="flex items-center gap-2"><Award className="h-4 w-4 text-accent" />Certificate of completion</li>
                  <li className="flex items-center gap-2"><InfinityIcon className="h-4 w-4 text-accent" />Lifetime access</li>
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Content */}
      <main className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-8">
            {/* What you'll learn */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold">What you'll learn</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {course.whatYouLearn.map((l) => (
                  <div key={l} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{l}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Videos */}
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
                      <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm opacity-70">
                        <div className="flex min-w-0 items-center gap-3">
                          <Lock className="h-4 w-4 shrink-0 text-muted-foreground" />
                          <span className="w-6 shrink-0 tabular-nums text-xs text-muted-foreground">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="truncate">{vid.title}</span>
                        </div>
                        <span className="shrink-0 text-xs text-muted-foreground">{vid.duration}</span>
                      </div>
                    ) : (
                      <Link
                        to="/learn/course/$courseId/video/$videoId"
                        params={{ courseId: course.id, videoId: vid.id }}
                        className="flex items-center justify-between gap-3 px-4 py-3 text-sm transition hover:bg-muted/40"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <PlayCircle className="h-4 w-4 shrink-0 text-accent" />
                          <span className="w-6 shrink-0 tabular-nums text-xs text-muted-foreground">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="truncate">{vid.title}</span>
                          {i === 0 && (
                            <Badge variant="secondary" className="ml-1 shrink-0">Preview</Badge>
                          )}
                        </div>
                        <span className="shrink-0 text-xs text-muted-foreground">{vid.duration}</span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </Card>


            {/* Instructor */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold">Instructor</h2>
              <div className="mt-4 flex flex-col items-start gap-4 sm:flex-row">
                <img src={course.instructorAvatar} alt={course.instructor}
                  className="h-20 w-20 rounded-full object-cover" />
                <div className="space-y-2">
                  <div>
                    <div className="font-semibold">{course.instructor}</div>
                    <div className="text-xs text-muted-foreground">
                      Lead Instructor · {course.instructorCourses} courses
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />{course.rating}</span>
                    <span>·</span>
                    <span>{course.students.toLocaleString()} students</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{course.instructorBio}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar — other levels */}
          <aside className="space-y-4">
            <Card className="p-5">
              <h3 className="text-sm font-semibold">Other levels</h3>
              <div className="mt-3 space-y-3">
                {mockCourses
                  .filter((c) => c.id !== course.id)
                  .map((c) => (
                    <Link
                      key={c.id}
                      to="/courses/$courseId"
                      params={{ courseId: c.id }}
                      className="flex gap-3 rounded-lg border p-3 transition hover:bg-muted/40"
                    >
                      <img src={c.thumbnail} alt="" className="h-14 w-20 shrink-0 rounded-md object-cover" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <Badge variant="secondary" className="text-[10px]">Level {c.level}</Badge>
                          {c.isFree ? (
                            <Badge className="bg-emerald-500 text-[10px] text-white hover:bg-emerald-500">FREE</Badge>
                          ) : (
                            <span className="text-xs font-semibold">{formatINR(c.price)}</span>
                          )}
                        </div>
                        <div className="mt-1 line-clamp-2 text-xs font-medium">{c.title}</div>
                      </div>
                    </Link>
                  ))}
              </div>
            </Card>
          </aside>
        </div>
      </main>

      {/* Sticky mobile enroll */}
      <div className="sticky bottom-0 z-30 border-t bg-background/95 p-3 backdrop-blur md:hidden">
        <div className="flex items-center gap-3">
          <div className="text-lg font-bold">{course.isFree ? "Free" : formatINR(course.price)}</div>
          <Button
            className="flex-1"
            onClick={() =>
              toast.success(course.isFree ? "Enrolled — happy learning!" : "Proceeding to checkout…")
            }
          >
            {course.isFree ? "Start Learning" : "Enroll Now"}
          </Button>
        </div>
      </div>

      <PublicFooter />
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