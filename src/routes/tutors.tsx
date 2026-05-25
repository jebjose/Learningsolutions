import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockTutors, mockCourses } from "@/lib/admin-mock";
import { PublicHeader, PublicFooter } from "./courses";

export const Route = createFileRoute("/tutors")({
  head: () => ({
    meta: [
      { title: "Our Tutors — Ophthalmic Academy" },
      { name: "description", content: "Meet the senior ophthalmic instructors behind every course." },
      { property: "og:title", content: "Our Tutors — Ophthalmic Academy" },
      { property: "og:description", content: "Meet the senior ophthalmic instructors behind every course." },
    ],
  }),
  component: TutorsPage,
});

function TutorsPage() {
  const tutorCourses = (id: string) => mockCourses.filter((c) => c.tutorId === id).length;

  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <main className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <header className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Meet our tutors</h1>
          <p className="mt-3 text-sm text-muted-foreground md:text-base">
            നിങ്ങളുടെ വളർച്ചയ്ക്ക് സമർപ്പിതരായ മുൻനിര ഒഫ്താൽമിക് വിദഗ്ധർ.
          </p>
        </header>

        <section className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mockTutors.map((t) => (
            <Card key={t.id} className="p-6">
              <div className="flex items-center gap-4">
                <img src={t.photo} alt={t.name} className="h-16 w-16 rounded-full object-cover" />
                <div>
                  <h2 className="font-semibold leading-tight">{t.name}</h2>
                  <p className="text-xs text-muted-foreground">{t.designation}</p>
                  {t.experience && (
                    <Badge variant="secondary" className="mt-1 text-[10px]">
                      {t.experience} experience
                    </Badge>
                  )}
                </div>
              </div>
              <p className="mt-4 line-clamp-4 text-sm text-muted-foreground">{t.bio}</p>
              <div className="mt-4 flex items-center justify-between border-t pt-4 text-xs text-muted-foreground">
                <span>{tutorCourses(t.id)} course{tutorCourses(t.id) === 1 ? "" : "s"}</span>
              </div>
            </Card>
          ))}
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}