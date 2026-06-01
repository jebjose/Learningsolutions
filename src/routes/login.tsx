import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useStudentAuth, STUDENT_DEMO } from "@/lib/student-auth";
import { PublicHeader, PublicFooter } from "./courses";

const schema = z.object({
  email: z.string().trim().email("Enter a valid email").max(255),
  password: z.string().min(6, "Minimum 6 characters").max(72),
});
type FormValues = z.infer<typeof schema>;

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — Irish Academy" },
      { name: "description", content: "Login to your student account." },
    ],
  }),
  component: LoginPage,
});
/* eslint-disable react-refresh/only-export-components */
function LoginPage() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const login = useStudentAuth((s) => s.login);
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: FormValues) => {
    const res = await login(values.email, values.password);
    if (res.ok) {
      toast.success("Welcome back!");
      navigate({ to: "/dashboard" });
    } else {
      toast.error(res.error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
        <Card className="p-6 md:p-8">
          <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Login to continue your learning. New here?{" "}
            <Link to="/signup" className="font-medium text-accent hover:underline">Create an account</Link>
          </p>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" autoComplete="email" placeholder="you@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={show ? "text" : "password"}
                          autoComplete="current-password"
                          placeholder="••••••••"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() => setShow((v) => !v)}
                          aria-label={show ? "Hide password" : "Show password"}
                          className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
                        >
                          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Login
              </Button>
            </form>
          </Form>

          <div className="mt-6 rounded-lg border border-dashed bg-muted/30 p-3 text-xs text-muted-foreground">
            Demo credentials — <span className="font-mono">{STUDENT_DEMO.email}</span> /{" "}
            <span className="font-mono">{STUDENT_DEMO.password}</span>
          </div>
        </Card>

        <div className="hidden items-center justify-center rounded-2xl bg-gradient-to-br from-accent/10 via-accent/5 to-transparent p-10 md:flex">
          <div className="max-w-sm space-y-4 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-foreground">
              IA
            </div>
            <h2 className="text-xl font-semibold">Keep learning, keep growing.</h2>
            <p className="text-sm text-muted-foreground">
              Pick up where you left off across all three levels of the
              Ophthalmic Lens Technician program.
            </p>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}