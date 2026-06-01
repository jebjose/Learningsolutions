import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Loader2, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useStudentAuth, STUDENT_DEMO_OTP } from "@/lib/student-auth";
import { PublicHeader, PublicFooter } from "./courses";

export const Route = createFileRoute("/verify-otp")({
  head: () => ({
    meta: [{ title: "Verify OTP — Iris Academy" }],
  }),
  component: VerifyOtpPage,
});

const RESEND_SECONDS = 60;

function VerifyOtpPage() {
  const navigate = useNavigate();
  const pending = useStudentAuth((s) => s.pending);
  const verifyOtp = useStudentAuth((s) => s.verifyOtp);
  const resendOtp = useStudentAuth((s) => s.resendOtp);

  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [seconds, setSeconds] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (!pending) {
      navigate({ to: "/signup", replace: true });
    }
  }, [pending, navigate]);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [seconds]);

  const onVerify = async () => {
    if (code.length !== 6) return;
    setSubmitting(true);
    const res = await verifyOtp(code);
    setSubmitting(false);
    if (res.ok) {
      toast.success("Email verified — welcome!");
      navigate({ to: "/dashboard" });
    } else {
      toast.error(res.error);
    }
  };

  const onResend = async () => {
    if (seconds > 0) return;
    await resendOtp();
    setSeconds(RESEND_SECONDS);
    toast.success("New OTP sent");
  };

  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <main className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-10">
        <Card className="w-full p-6 md:p-8">
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-accent/10 text-accent">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="text-center text-xl font-bold tracking-tight">Verify your email</h1>
          <p className="mt-1 text-center text-sm text-muted-foreground">
            We've sent a 6-digit code to{" "}
            <span className="font-medium text-foreground">{pending?.email ?? "your email"}</span>
          </p>

          <div className="mt-6 flex justify-center">
            <InputOTP maxLength={6} value={code} onChange={setCode}>
              <InputOTPGroup>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <InputOTPSlot key={i} index={i} className="h-11 w-11 text-base" />
                ))}
              </InputOTPGroup>
            </InputOTP>
          </div>

          <Button className="mt-6 w-full" disabled={code.length !== 6 || submitting} onClick={onVerify}>
            {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Verify and continue
          </Button>

          <div className="mt-4 text-center text-xs text-muted-foreground">
            Didn't get the code?{" "}
            <button
              type="button"
              onClick={onResend}
              disabled={seconds > 0}
              className="font-medium text-accent hover:underline disabled:cursor-not-allowed disabled:text-muted-foreground"
            >
              {seconds > 0 ? `Resend in ${seconds}s` : "Resend OTP"}
            </button>
          </div>

          <div className="mt-6 flex items-center gap-2 rounded-lg border border-dashed bg-muted/30 p-3 text-xs text-muted-foreground">
            <Mail className="h-4 w-4 shrink-0" />
            <span>
              Demo OTP: <span className="font-mono font-semibold">{STUDENT_DEMO_OTP}</span> (until Gmail SMTP backend is wired)
            </span>
          </div>

          <div className="mt-4 text-center text-xs">
            <Link to="/signup" className="text-muted-foreground hover:text-foreground">← Back to signup</Link>
          </div>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}