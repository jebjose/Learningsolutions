import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Users,
  GraduationCap,
  Calendar,
  TrendingUp,
  ShieldCheck,
  Handshake,
  Target,
  BarChart3,
  MessageSquare,
  Star,
  ArrowRight,
} from "lucide-react";

import {
  FaYoutube,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";

import heroStudent from "@/assets/hero-student.png";

import { FeatureCard } from "@/components/Landing/FeatureCard";
import { FloatingIcon } from "@/components/Landing/FloatingIcon";

import { formatINR, mockCourses } from "@/lib/admin-mock";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_public/")({
  component: HomePage,
});

function HomePage() {
  const featured = mockCourses.slice(0, 8);

  return (
    <>
      {/* Hero */}
      <section className="relative grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Decorative Dots */}
        <div
          className="pointer-events-none absolute right-6 top-10 h-32 w-32 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1.5px, transparent 1.5px)",
            backgroundSize: "12px 12px",
          }}
        />

        {/* Left */}
        <div className="relative z-10 flex flex-col justify-center">
          <h1 className="text-5xl font-extrabold tracking-tight text-brand-dark md:text-6xl">
            IRIS ACADEMY
          </h1>

          <p className="mt-6 text-3xl font-bold leading-tight text-brand md:text-4xl">
            Be an eye professional,
            <br />
            build a bright future
          </p>

          <div className="mt-4 h-1 w-16 rounded bg-brand" />

          <p className="mt-6 max-w-md text-lg text-brand-dark/70">
            The scientific business study of the visual system.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <FeatureCard
              icon={Users}
              label="Learn from Experts"
            />

            <FeatureCard
              icon={GraduationCap}
              label="Industry Relevant Courses"
            />

            <FeatureCard
              icon={Calendar}
              label="Flexible Learning"
            />

            <FeatureCard
              icon={TrendingUp}
              label="Career Growth"
            />

            <FeatureCard
              icon={ShieldCheck}
              label="Certified Courses"
            />
          </div>

          {/* Socials */}
          <div className="mt-10 flex items-center gap-4">
            <span className="text-sm font-semibold text-brand-dark/80">
              Follow us:
            </span>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-lg shadow-brand/30 transition hover:bg-brand/90"
            >
              <FaYoutube className="h-5 w-5" />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-lg shadow-brand/30 transition hover:bg-brand/90"
            >
              <FaInstagram className="h-5 w-5" />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-lg shadow-brand/30 transition hover:bg-brand/90"
            >
              <FaFacebookF className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Right */}
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-[520px] w-[520px] rounded-full bg-brand/5" />
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-[420px] w-[420px] rounded-full bg-brand/10" />
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-[320px] w-[320px] rounded-full bg-brand/15" />
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-[220px] w-[220px] rounded-full bg-brand/25" />
          </div>

          <img
            src={heroStudent}
            alt="Iris Academy graduate"
            width={1024}
            height={1024}
            className="relative z-10 h-[520px] w-[520px] rounded-full object-cover object-top drop-shadow-2xl"
          />

          <FloatingIcon
            icon={Users}
            className="left-8 top-16"
          />

          <FloatingIcon
            icon={Handshake}
            className="left-0 top-1/2"
          />

          <FloatingIcon
            icon={Target}
            className="right-4 top-32"
          />

          <FloatingIcon
            icon={BarChart3}
            className="right-0 top-1/2"
          />

          <FloatingIcon
            icon={MessageSquare}
            className="bottom-32 right-6"
          />
        </div>
      </section>

      {/* Courses */}
      <section className="mt-24 border-t pt-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Courses
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
            Explore expert-led courses and build the knowledge
            to advance your career in optometry.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((course) => (
            <Card
              key={course.id}
              className="group flex flex-col overflow-hidden p-0 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <Link
                to="/courses/$courseId"
                params={{ courseId: course.id }}
              >
                <div className="aspect-video overflow-hidden bg-muted">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug">
                  {course.title}
                </h3>

                <p className="mt-2 text-xs font-medium text-primary">
                  Video Course
                </p>

                <div className="mt-2 flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {course.students}+ learners
                  </span>

                  {!course.isFree && (
                    <span className="font-semibold text-foreground">
                      {formatINR(course.price)}
                    </span>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button asChild size="lg">
            <Link to="/courses">
              Explore More Courses
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}