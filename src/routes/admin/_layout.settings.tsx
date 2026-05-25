import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useAdminAuth } from "@/lib/admin-auth";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/_layout/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const user = useAdminAuth((s) => s.user);
  return (
    <div>
      <PageHeader title="Settings" description="Manage your platform configuration" />
      <Tabs defaultValue="general">
        <TabsList className="flex flex-wrap">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="email">Email</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card className="p-6">
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-1.5"><Label>Platform name</Label><Input defaultValue="Lumen LMS" /></div>
              <div className="space-y-1.5"><Label>Support email</Label><Input defaultValue="support@lumen.app" /></div>
              <div className="space-y-1.5 lg:col-span-2"><Label>Tagline</Label><Input defaultValue="Modern learning, beautifully managed." /></div>
            </div>
            <Button className="mt-4" onClick={() => toast.success("Settings saved")}>Save changes</Button>
          </Card>
        </TabsContent>

        <TabsContent value="branding">
          <Card className="p-6 space-y-4">
            <div className="space-y-1.5"><Label>Primary accent (read-only preview)</Label>
              <div className="flex items-center gap-2"><span className="h-8 w-16 rounded-md bg-accent" /><Input defaultValue="oklch(0.55 0.24 305)" readOnly /></div>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3"><div><p className="text-sm font-medium">Show platform badge</p><p className="text-xs text-muted-foreground">Display a small "Powered by Lumen" badge on student pages.</p></div><Switch defaultChecked /></div>
          </Card>
        </TabsContent>

        <TabsContent value="payments">
          <Card className="p-6 space-y-4">
            <div className="space-y-1.5"><Label>Stripe public key</Label><Input placeholder="pk_live_…" /></div>
            <div className="space-y-1.5"><Label>Default currency</Label><Input defaultValue="USD" /></div>
            <Button onClick={() => toast.success("Payment settings saved")}>Save</Button>
          </Card>
        </TabsContent>

        <TabsContent value="email">
          <Card className="p-6 space-y-4">
            <div className="space-y-1.5"><Label>From address</Label><Input defaultValue="hello@lumen.app" /></div>
            <div className="space-y-1.5"><Label>SMTP host</Label><Input placeholder="smtp.resend.com" /></div>
            <Button onClick={() => toast.success("Email settings saved")}>Save</Button>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-3"><div><p className="text-sm font-medium">Require two-factor for admins</p><p className="text-xs text-muted-foreground">Adds an extra step at sign-in.</p></div><Switch defaultChecked /></div>
            <div className="flex items-center justify-between rounded-lg border p-3"><div><p className="text-sm font-medium">Session timeout (8 hours)</p><p className="text-xs text-muted-foreground">Sign admins out after inactivity.</p></div><Switch /></div>
          </Card>
        </TabsContent>

        <TabsContent value="profile">
          <Card className="p-6">
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-1.5"><Label>Name</Label><Input defaultValue={user?.name} /></div>
              <div className="space-y-1.5"><Label>Email</Label><Input defaultValue={user?.email} /></div>
              <div className="space-y-1.5 lg:col-span-2"><Label>Bio</Label><Textarea rows={3} placeholder="A short bio for your team profile." /></div>
            </div>
            <Button className="mt-4" onClick={() => toast.success("Profile updated")}>Update profile</Button>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}