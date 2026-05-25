import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockCourses, type MockUser } from "@/lib/admin-mock";
import { toast } from "sonner";

type Mode = "create" | "edit" | "view";

export function StudentFormDialog({
  open,
  onOpenChange,
  mode,
  student,
  onSave,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  mode: Mode;
  student?: MockUser;
  onSave?: (data: Partial<MockUser>) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<MockUser["status"]>("Active");
  const [course, setCourse] = useState<string>("none");
  const readOnly = mode === "view";

  useEffect(() => {
    if (!open) return;
    setName(student?.name ?? "");
    setEmail(student?.email ?? "");
    setPhone(student?.phone ?? "");
    setPassword("");
    setStatus(student?.status ?? "Active");
    setCourse("none");
  }, [open, student]);

  const submit = () => {
    if (mode === "create") {
      if (!name || !email || !password) return toast.error("Name, email and password are required");
      if (!email.includes("@")) return toast.error("Enter a valid email");
      toast.success(`Student ${name} created`);
    } else {
      toast.success(`Student ${name} updated`);
      onSave?.({ name, email, phone, status });
    }
    onOpenChange(false);
  };

  const title = mode === "create" ? "Add new student" : mode === "edit" ? "Edit student" : "Student details";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {mode === "create" ? "Quickly register a new student." : "Manage this student's profile."}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3">
          <div className="space-y-1.5">
            <Label>Full name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} disabled={readOnly} />
          </div>
          <div className="space-y-1.5">
            <Label>Email</Label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={readOnly} />
          </div>
          <div className="space-y-1.5">
            <Label>Phone</Label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} disabled={readOnly} placeholder="+1 555…" />
          </div>
          {mode === "create" && (
            <div className="space-y-1.5">
              <Label>Password</Label>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
          )}
          {mode !== "view" && (
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as MockUser["status"])}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Deactivate">Deactivate</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
          {mode === "create" && (
            <div className="space-y-1.5">
              <Label>Assign course (optional)</Label>
              <Select value={course} onValueChange={setCourse}>
                <SelectTrigger><SelectValue placeholder="Select a course" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  {mockCourses.map((c) => (
                    <SelectItem key={c.id} value={c.id}>{c.title}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {readOnly ? "Close" : "Cancel"}
          </Button>
          {!readOnly && <Button onClick={submit}>{mode === "create" ? "Create student" : "Save"}</Button>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}