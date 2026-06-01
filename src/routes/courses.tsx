import { createFileRoute, Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Video as VideoIcon, ArrowRight, Star, LayoutDashboard, LogOut,  } from "lucide-react";
import { formatINR, formatVideoTotal, mockCourses } from "@/lib/admin-mock";
import { useStudentAuth } from "@/lib/student-auth";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "All Courses — Iris Academy" },
      { name: "description", content: "Learn ophthalmic lens technician skills across three structured levels. Start free." },
    ],
  }),
  component: CoursesIndex,
});

function CoursesIndex() {
  const pathname = useLocation({ select: (location) => location.pathname });

  if (pathname !== "/courses") return <Outlet />;

  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <main className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <header className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs text-muted-foreground">
            പഠിക്കൂ • വളരൂ • വിജയിക്കൂ
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            IRIS ACADEMY
          </h1>
          <p className="mt-3 text-sm text-muted-foreground md:text-base">
            സൗജന്യ ഇൻട്രഡക്ഷനിൽ നിന്ന് ആരംഭിച്ച്,
             തുടർന്ന് ഇന്റർമീഡിയറ്റ്, അഡ്വാൻസ്ഡ് പെയ്ഡ് ട്രെയിനിംഗിലേക്ക് കടക്കാം.
          </p>
        </header>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          {mockCourses.map((c) => (
            <Card
              key={c.id}
              className="group flex flex-col overflow-hidden p-0 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-video overflow-hidden bg-muted">
                <img
                  src={c.thumbnail}
                  alt={c.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <Badge className="absolute left-3 top-3" variant="secondary">
                  Level {c.level}
                </Badge>
                <Badge
                  className={`absolute right-3 top-3 ${c.isFree ? "bg-emerald-500 text-white hover:bg-emerald-500" : ""}`}
                  variant={c.isFree ? "default" : "default"}
                >
                  {c.isFree ? "FREE" : formatINR(c.price)}
                </Badge>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="line-clamp-2 text-base font-semibold leading-snug">{c.title}</h2>
                <p className="mt-1 text-xs text-muted-foreground">by {c.instructor}</p>
                <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">
                  {c.shortDescription}
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2 border-t pt-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><VideoIcon className="h-3.5 w-3.5" />{c.videos.length}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{formatVideoTotal(c.videos)}</span>
                  <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{c.students.toLocaleString()}</span>
                </div>
                <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {c.rating} · {c.reviews} reviews
                </div>
                <Button asChild className="mt-5 w-full">
                  <Link to="/courses/$courseId" params={{ courseId: c.id }}>
                    {c.isFree ? "Start Learning" : "View Course"}
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}

export function PublicHeader() {
  const { user, isAuthenticated, logout } = useStudentAuth();
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-accent text-accent-foreground">
            IA
          </span>
          <span className="hidden text-sm sm:inline">IRIS ACADEMY</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm sm:gap-2">
          <Link to="/" className="hidden px-2 py-1 text-muted-foreground hover:text-foreground sm:inline" activeOptions={{ exact: true }} activeProps={{ className: "text-foreground font-medium" }}>Home</Link>
          <Link to="/courses" className="px-2 py-1 text-muted-foreground hover:text-foreground" activeProps={{ className: "text-foreground font-medium" }}>Courses</Link>
          <Link to="/tutors" className="hidden px-2 py-1 text-muted-foreground hover:text-foreground sm:inline" activeProps={{ className: "text-foreground font-medium" }}>Tutors</Link>
          <Link to="/about" className="hidden px-2 py-1 text-muted-foreground hover:text-foreground sm:inline" activeProps={{ className: "text-foreground font-medium" }}>About</Link>
          {isAuthenticated ? (
            <>
              <Button asChild size="sm" variant="ghost"><Link to="/dashboard"><LayoutDashboard className="mr-1  h-4 w-4" />{user?.name ?? "Dashboard"}</Link></Button>
              <Button size="sm"
                      className="rounded-full bg-red-400 hover:bg-red-500 text-white px-4"
                       onClick={() => {logout(); navigate({ to: "/" });}}>
                <LogOut className="h-4 w-4" /> Logout
              </Button>
            </>
          ) : ( 
            <>
            <Button asChild size="sm" variant="ghost"><Link to="/login">Login</Link></Button>
            <Button asChild size="sm"><Link to="/signup">Sign up</Link></Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} IRIS ACADEMY. All rights reserved.
      </div>
    </footer>
  );
}