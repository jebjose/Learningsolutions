import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { Eye, EyeOff, Loader2, Lightbulb} from "lucide-react";
import { useAdminAuth, ADMIN_DEMO_CREDENTIALS } from "@/lib/admin-auth";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/login")({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const login = useAdminAuth((s) => s.login);
  const [email, setEmail] = useState(ADMIN_DEMO_CREDENTIALS.email);
  const [password, setPassword] = useState(ADMIN_DEMO_CREDENTIALS.password);
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.includes("@")) return setError("Please enter a valid email");
    if (password.length < 6) return setError("Password must be at least 6 characters");
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (res.ok) {
      toast.success("Welcome back");
      navigate({ to: "/admin/dashboard" });
    } else {
      setError(res.error);
    }
  };

  return (
    <div className="relative grid min-h-screen lg:grid-cols-2">
      {/* Visual side */}
      <div className="relative hidden overflow-hidden lg:block">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 80% at 0% 0%, color-mix(in oklab, var(--accent) 40%, transparent), transparent 60%), radial-gradient(80% 60% at 100% 100%, color-mix(in oklab, var(--accent) 30%, transparent), transparent 60%), oklch(0.18 0.04 285)",
          }}
        />
        <div className="relative z-10 flex h-full flex-col justify-between p-12 text-white">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 backdrop-blur">
              <Lightbulb className="h-4 w-4" />
            </span>
            <span className="text-base font-semibold">platform</span>
          </div>
          <div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight">
              Run your learning platform with confidence.
            </h1>
            <p className="mt-3 max-w-md text-sm text-white/70">
              Manage courses, instructors, payments and analytics from a single, beautifully crafted console.
            </p>
          </div>
        </div>
      </div>

      {/* Form side */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <Card className="w-full max-w-md p-8">
          <div className="mb-6 flex flex-col items-start gap-1">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground lg:hidden">
              <Lightbulb className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-semibold tracking-tight">Sign in to admin</h2>
            <p className="text-sm text-muted-foreground">Use your administrator credentials to continue.</p>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@demo.com" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="pw">Password</Label>
                <button type="button" className="text-xs font-medium text-accent hover:underline" onClick={() => toast("Password reset link sent to your email")}>
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Input id="pw" type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground hover:text-foreground" aria-label="Toggle password">
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="remember" checked={remember} onCheckedChange={(v) => setRemember(Boolean(v))} />
              <Label htmlFor="remember" className="text-sm font-normal text-muted-foreground">Remember me for 30 days</Label>
            </div>

            {error && (
              <div className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">{error}</div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Sign in
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Demo: <code className="rounded bg-muted px-1.5 py-0.5">admin@demo.com</code> / <code className="rounded bg-muted px-1.5 py-0.5">admin123</code>
            </p>
          </form>
        </Card>
      </div>
    </div>
  );
}