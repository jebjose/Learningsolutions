import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Bell, Lock, ShieldCheck, Trash2, UserCog } from "lucide-react";
import { toast } from "sonner";
import { useStudentAuth } from "@/lib/student-auth";

export const Route = createFileRoute("/_student/settings")({
  head: () => ({ meta: [{ title: "Settings — Ophthalmic Academy" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const navigate = useNavigate();
  const logout = useStudentAuth((s) => s.logout);

  const [pwd, setPwd] = useState({ current: "", next: "", confirm: "" });
  const [notif, setNotif] = useState({
    courseUpdates: true,
    lessonReminders: true,
    promos: false,
    emailReceipts: true,
  });
  const [privacy, setPrivacy] = useState({ showProgress: true, allowAnalytics: true });

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-xl font-bold tracking-tight md:text-2xl">Settings</h2>
        <p className="text-sm text-muted-foreground">Manage your account, security, and preferences.</p>
      </div>

      <Card className="p-6">
        <SectionTitle icon={<Lock className="h-4 w-4" />} title="Change password" desc="Update your account password." />
        <form
          className="mt-4 grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (pwd.next.length < 6) return toast.error("New password too short");
            if (pwd.next !== pwd.confirm) return toast.error("Passwords do not match");
            setPwd({ current: "", next: "", confirm: "" });
            toast.success("Password updated");
          }}
        >
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="cur">Current password</Label>
            <Input id="cur" type="password" value={pwd.current} onChange={(e) => setPwd({ ...pwd, current: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="next">New password</Label>
            <Input id="next" type="password" value={pwd.next} onChange={(e) => setPwd({ ...pwd, next: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="conf">Confirm</Label>
            <Input id="conf" type="password" value={pwd.confirm} onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })} />
          </div>
          <div className="sm:col-span-2 flex justify-end">
            <Button type="submit">Update password</Button>
          </div>
        </form>
      </Card>

      <Card className="p-6">
        <SectionTitle icon={<Bell className="h-4 w-4" />} title="Notification preferences" desc="Choose what we email you about." />
        <div className="mt-4 divide-y">
          <ToggleRow
            label="Course updates"
            desc="New lessons, materials, and announcements."
            checked={notif.courseUpdates}
            onChange={(v) => setNotif({ ...notif, courseUpdates: v })}
          />
          <ToggleRow
            label="Lesson reminders"
            desc="Gentle nudges to keep your streak going."
            checked={notif.lessonReminders}
            onChange={(v) => setNotif({ ...notif, lessonReminders: v })}
          />
          <ToggleRow
            label="Promotions"
            desc="Discounts and new course launches."
            checked={notif.promos}
            onChange={(v) => setNotif({ ...notif, promos: v })}
          />
          <ToggleRow
            label="Email receipts"
            desc="Receive an email when a payment is approved."
            checked={notif.emailReceipts}
            onChange={(v) => setNotif({ ...notif, emailReceipts: v })}
          />
        </div>
      </Card>

      <Card className="p-6">
        <SectionTitle icon={<ShieldCheck className="h-4 w-4" />} title="Privacy" desc="Control what's shared." />
        <div className="mt-4 divide-y">
          <ToggleRow
            label="Show my progress"
            desc="Allow instructors to see your course progress."
            checked={privacy.showProgress}
            onChange={(v) => setPrivacy({ ...privacy, showProgress: v })}
          />
          <ToggleRow
            label="Analytics"
            desc="Help us improve by sharing anonymous usage data."
            checked={privacy.allowAnalytics}
            onChange={(v) => setPrivacy({ ...privacy, allowAnalytics: v })}
          />
        </div>
      </Card>

      <Card className="p-6">
        <SectionTitle icon={<UserCog className="h-4 w-4" />} title="Account" desc="Manage your session and account." />
        <Separator className="my-4" />
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => {
              logout();
              navigate({ to: "/login" });
            }}
          >
            Log out
          </Button>
          <Button
            variant="destructive"
            onClick={() => toast.info("Please contact support to delete your account.")}
          >
            <Trash2 className="mr-1.5 h-4 w-4" /> Delete account
          </Button>
        </div>
      </Card>
    </div>
  );
}

function SectionTitle({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <span className="text-muted-foreground">{icon}</span>
        <h3 className="text-base font-semibold">{title}</h3>
      </div>
      <p className="mt-0.5 text-xs text-muted-foreground">{desc}</p>
    </div>
  );
}

function ToggleRow({ label, desc, checked, onChange }: { label: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}