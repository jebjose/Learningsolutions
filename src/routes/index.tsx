import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight, Award, BookOpen, CheckCircle2, Clock, GraduationCap,
  PlayCircle, Star, Users, Video as VideoIcon,
} from "lucide-react";
import { formatINR, formatVideoTotal, mockCourses, mockTutors } from "@/lib/admin-mock";
import { PublicHeader, PublicFooter } from "./courses";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IRIS ACADEMY — Become a Certified Lens Technician" },
      { name: "description", content: "Three-level ophthalmic lens technician program. Start free, learn from senior instructors, get hands-on with real workshop skills." },
      { property: "og:title", content: "IRIS ACADEMY — Become a Certified Lens Technician" },
      { property: "og:description", content: "Three-level ophthalmic lens technician program. Start free, learn from senior instructors." },
    ],
  }),
  component: LandingPage,
});
/* eslint-disable react-refresh/only-export-components */
function LandingPage() {
  const featured = mockCourses.slice(0, 3);
  const topTutors = mockTutors.slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />

      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-accent/10 via-background to-background" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs text-muted-foreground">
              Kerala's most practical lens technician training
            </div>
            <h2 className="text-1xl font-bold leading-tight tracking-tight md:text-2xl">
              പഠിക്കൂ • വളരൂ • വിജയിക്കൂ
            </h2>
            <p className="max-w-xl text-base text-muted-foreground md:text-lg">
              നേത്രശാസ്ത്രവും ദൃശ്യവ്യവസ്ഥയും ശാസ്ത്രീയമായി പഠിക്കാൻ സഹായിക്കുന്ന
              സമഗ്രമായ പഠന പ്ലാറ്റ്ഫോം. അറിവും പ്രായോഗിക പരിശീലനവും വഴി
              മികച്ച കരിയറിലേക്കുള്ള നിങ്ങളുടെ യാത്ര ഇവിടെ തുടങ്ങൂ.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/courses">Browse Courses <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/signup">Create a free account</Link>
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-accent" />6,000+ students</span>
              <span className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-amber-400 text-amber-400" />4.9 average rating</span>
              <span className="flex items-center gap-1.5"><Award className="h-4 w-4 text-accent" />Certificate on completion</span>
            </div>
          </div>

          {/* Hero card */}
          <div className="relative">
            <Card className="overflow-hidden p-0 shadow-xl">
              <div className="relative aspect-video bg-muted">
                <img
                  src={featured[0].thumbnail}
                  alt={featured[0].title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <PlayCircle className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-white/95" />
                <Badge className="absolute left-3 top-3 bg-emerald-500 text-white hover:bg-emerald-500">FREE · Level 1</Badge>
              </div>
              <div className="space-y-3 p-5">
                <h3 className="font-semibold leading-snug">{featured[0].title}</h3>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><VideoIcon className="h-3.5 w-3.5" />{featured[0].videos.length} videos</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{formatVideoTotal(featured[0].videos)}</span>
                </div>
                <Button asChild className="w-full">
                  <Link to="/courses/$courseId" params={{ courseId: featured[0].id }}>
                    Start free
                  </Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Featured Courses</h2>
              <p className="mt-1 text-sm text-muted-foreground">Three independent levels — pick where to start.</p>
            </div>
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link to="/courses">View all <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((c) => (
              <Card key={c.id} className="group flex flex-col overflow-hidden p-0 transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <img src={c.thumbnail} alt={c.title} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <Badge className="absolute left-3 top-3" variant="secondary">Level {c.level}</Badge>
                  <Badge className={`absolute right-3 top-3 ${c.isFree ? "bg-emerald-500 text-white hover:bg-emerald-500" : ""}`}>
                    {c.isFree ? "FREE" : formatINR(c.price)}
                  </Badge>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="line-clamp-2 text-base font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{c.shortDescription}</p>
                  <Button asChild className="mt-4 w-full" variant={c.isFree ? "default" : "outline"}>
                    <Link to="/courses/$courseId" params={{ courseId: c.id }}>
                      View course <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Learn With Us */}
      <section className="border-b bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Why learn with us</h2>
            <p className="mt-2 text-sm text-muted-foreground">ഒപ്റ്റിക്കൽ ഷോപ്പുകൾക്കായുള്ള പ്രൈക്ടിക്കൽ മെന്റർ പരിശീലനം.</p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: BookOpen, title: "പ്രൈക്ടിക്കൽ പഠനപദ്ധതി", body: "യഥാർത്ഥ വർക്ക്‌ഷോപ്പ് സാഹചര്യങ്ങളെ അടിസ്ഥാനമാക്കിയ പരിശീലനം." },
              { icon: GraduationCap, title: "വിദഗ്ധ അധ്യാപകർ", body: "വർഷങ്ങളായ ക്ലിനിക്കൽ, വർക്ക്‌ഷോപ്പ് അനുഭവമുള്ള സീനിയർ പരിശീലകർ." },
              { icon: CheckCircle2, title: "വിദ്യാർത്ഥികേന്ദ്രിതം", body: "സൗജന്യ ഇൻട്രഡക്ഷൻ — പഠനം പണത്തിനാൽ പരിമിതപ്പെടരുത്." },
              { icon: Award, title: "അംഗീകൃതം", body: "ഓരോ വിജയകരമായ പരിശീലന ഘട്ടത്തിനും പൂർത്തീകരണ സർട്ടിഫിക്കറ്റ് ലഭിക്കും." },
            ].map((f) => (
              <Card key={f.title} className="p-5">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
                  <f.icon className="h-5 w-5 icon" />
                </div>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Top Tutors */}
      <section className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Meet your instructors</h2>
              <p className="mt-1 text-sm text-muted-foreground">നിങ്ങളെ പരിശീലിപ്പിക്കുന്ന ഇൻഡസ്ട്രി വിദഗ്ധർ.</p>
            </div>
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link to="/tutors">View all <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topTutors.map((t) => (
              <Card key={t.id} className="flex flex-col items-center p-5 text-center">
                <img src={t.photo} alt={t.name} className="h-20 w-20 rounded-full object-cover" />
                <h3 className="mt-3 font-semibold">{t.name}</h3>
                <p className="text-xs text-muted-foreground">{t.designation}</p>
                <p className="mt-2 line-clamp-3 text-xs text-muted-foreground">{t.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Ready to start your optical career?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Create a free account in seconds and start with Level 1 today.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg"><Link to="/signup">Sign up free</Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/courses">Browse courses</Link></Button>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}