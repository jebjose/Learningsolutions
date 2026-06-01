import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Camera, KeyRound } from "lucide-react";
import { toast } from "sonner";
import { useStudentAuth } from "@/lib/student-auth";

export const Route = createFileRoute("/_student/profile")({
  head: () => ({ meta: [{ title: "My Profile — Ophthalmic Academy" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const user = useStudentAuth((s) => s.user)!;
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone ?? "");
  const [pwd, setPwd] = useState({ current: "", next: "", confirm: "" });

  const initials = name.slice(0, 2).toUpperCase();

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="p-6 lg:col-span-1">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="relative">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="bg-accent text-accent-foreground text-xl">{initials}</AvatarFallback>
            </Avatar>
            <button
              type="button"
              className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full border bg-card shadow-sm hover:bg-muted"
              aria-label="Change photo"
              onClick={() => toast.info("Photo upload coming soon")}
            >
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <div>
            <p className="font-semibold">{name}</p>
            <p className="text-xs text-muted-foreground">{email}</p>
          </div>
        </div>
      </Card>

      <div className="space-y-6 lg:col-span-2">
        <Card className="p-6">
          <h3 className="text-base font-semibold">Personal information</h3>
          <p className="text-xs text-muted-foreground">Update your name and contact details.</p>
          <form
            className="mt-4 grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Profile updated");
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="phone">Phone number</Label>
              <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98xxxxxxxx" />
            </div>
            <div className="sm:col-span-2 flex justify-end">
              <Button type="submit">Save changes</Button>
            </div>
          </form>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-base font-semibold">Change password</h3>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">Use a strong password you don't reuse anywhere else.</p>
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
              <Label htmlFor="conf">Confirm new password</Label>
              <Input id="conf" type="password" value={pwd.confirm} onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })} />
            </div>
            <div className="sm:col-span-2 flex justify-end">
              <Button type="submit" variant="outline">Update password</Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}