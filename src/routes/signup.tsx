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
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useStudentAuth } from "@/lib/student-auth";
import { PublicHeader, PublicFooter } from "./courses";

const schema = z
  .object({
    name: z.string().trim().min(2, "Name is too short").max(100),
    email: z.string().trim().email("Enter a valid email").max(255),
    phone: z.string().trim().max(20).optional().or(z.literal("")),
    password: z.string().min(6, "Minimum 6 characters").max(72),
    confirm: z.string(),
    terms: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms",
}),
  })
  .refine((d) => d.password === d.confirm, {
    path: ["confirm"],
    message: "Passwords do not match",
  });
type FormValues = z.infer<typeof schema>;

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up — Ophthalmic Academy" },
      { name: "description", content: "Create your free student account." },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const requestSignup = useStudentAuth((s) => s.requestSignup);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", password: "", confirm: "", terms: false as unknown as true },
  });

  const onSubmit = async (values: FormValues) => {
    const res = await requestSignup({
      name: values.name,
      email: values.email,
      phone: values.phone || undefined,
      password: values.password,
    });
    if (res.ok) {
      toast.success("OTP sent to your email");
      navigate({ to: "/verify-otp" });
    } else {
      toast.error(res.error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
        <Card className="p-6 md:p-8">
          <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Already have one?{" "}
            <Link to="/login" className="font-medium text-accent hover:underline">Login</Link>
          </p>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem>
                  <FormLabel>Full name</FormLabel>
                  <FormControl><Input autoComplete="name" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl><Input type="email" autoComplete="email" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="phone" render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone <span className="text-muted-foreground">(optional)</span></FormLabel>
                  <FormControl><Input type="tel" autoComplete="tel" placeholder="+91 90000 00000" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField control={form.control} name="password" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input type={show ? "text" : "password"} autoComplete="new-password" {...field} />
                        <button type="button" onClick={() => setShow((v) => !v)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
                          aria-label={show ? "Hide password" : "Show password"}>
                          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="confirm" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm password</FormLabel>
                    <FormControl><Input type={show ? "text" : "password"} autoComplete="new-password" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <FormField control={form.control} name="terms" render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-2 space-y-0 pt-1">
                  <FormControl>
                    <Checkbox checked={field.value as unknown as boolean}
                      onCheckedChange={(c) => field.onChange(c === true)} />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel className="text-sm font-normal text-muted-foreground">
                      I agree to the Terms of Service and Privacy Policy.
                    </FormLabel>
                    <FormMessage />
                  </div>
                </FormItem>
              )} />

              <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create account
              </Button>
            </form>
          </Form>
        </Card>

        <div className="hidden items-center justify-center rounded-2xl bg-gradient-to-br from-accent/10 via-accent/5 to-transparent p-10 md:flex">
          <div className="max-w-sm space-y-4 text-center">
            <h2 className="text-xl font-semibold">Start free in 60 seconds</h2>
            <p className="text-sm text-muted-foreground">
              Get instant access to Level 1 — our free ophthalmic lens technician introduction.
              No credit card required.
            </p>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}