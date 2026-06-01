import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, GraduationCap, HeartHandshake, Target } from "lucide-react";
import { PublicHeader, PublicFooter } from "./courses";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Ophthalmic Academy" },
      { name: "description", content: "Our mission is to make practical optical training accessible to everyone." },
      { property: "og:title", content: "About — Ophthalmic Academy" },
      { property: "og:description", content: "Practical optical training, built for real workshops." },
    ],
  }),
  component: AboutPage,
});
/* eslint-disable react-refresh/only-export-components */
function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <main>
        <section className="border-b">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center md:py-24">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Practical optical training, built for real workshops.
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
              ഇന്ത്യയിലെ ഒപ്റ്റിക്കൽ രംഗത്ത് വിജയിക്കാൻ ആവശ്യമായ കഴിവും
               ആത്മവിശ്വാസവും ലെൻസ് ടെക്നീഷ്യൻമാർക്ക് ഞങ്ങൾ നൽകുന്നു.
            </p>
          </div>
        </section>

        <section className="border-b">
          <div className="mx-auto grid max-w-5xl gap-6 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Target, title: "ഞങ്ങളുടെ ദൗത്യം", body: "ഓരോ ആഗ്രഹിക്കുന്ന ടെക്നീഷ്യനും ഒഫ്താൽമിക് പരിശീലനം ലഭ്യമാക്കുക." },
              { icon: GraduationCap, title: "വിദഗ്ധ അധ്യാപകർ", body: "വർഷങ്ങളായ ക്ലിനിക്കൽ, വർക്ക്‌ഷോപ്പ് അനുഭവമുള്ള സീനിയർ പരിശീലകർ." },
              { icon: Award, title: "അംഗീകൃതം", body: "ഓരോ വിജയകരമായ പരിശീലന ഘട്ടത്തിനും പൂർത്തീകരണ സർട്ടിഫിക്കറ്റ് ലഭിക്കും." },
              { icon: HeartHandshake, title: "വിദ്യാർത്ഥികേന്ദ്രിതം", body: "സൗജന്യ ഇൻട്രഡക്ഷൻ — പഠനം പണത്തിനാൽ പരിമിതപ്പെടരുത്." },
            ].map((f) => (
              <Card key={f.title} className="p-5">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-3xl px-4 py-16 text-center">
            <h2 className="text-2xl font-bold tracking-tight">Ready to learn?</h2>
            <p className="mt-2 text-sm text-muted-foreground">Start free with our introduction.</p>
            <div className="mt-6 flex justify-center gap-3">
              <Button asChild><Link to="/courses">Browse courses</Link></Button>
              <Button asChild variant="outline"><Link to="/signup">Sign up</Link></Button>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}