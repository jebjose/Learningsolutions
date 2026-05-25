import { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Upload, X } from "lucide-react";
import { toast } from "sonner";
import type { MockTutor } from "@/lib/admin-mock";

type Mode = "create" | "edit" | "view";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  mode: Mode;
  tutor?: MockTutor;
  onSubmit?: (data: Omit<MockTutor, "id">) => void;
}

const empty: Omit<MockTutor, "id"> = {
  name: "",
  designation: "",
  email: "",
  phone: "",
  photo: "",
  bio: "",
  experience: "",
  socials: {},
  status: "Active",
};

export function TutorFormDialog({ open, onOpenChange, mode, tutor, onSubmit }: Props) {
  const [form, setForm] = useState<Omit<MockTutor, "id">>(empty);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const readOnly = mode === "view";

  useEffect(() => {
    if (!open) return;
    if (tutor) {
      const { id: _id, ...rest } = tutor;
      setForm(rest);
    } else setForm(empty);
  }, [open, tutor]);

  const set = <K extends keyof Omit<MockTutor, "id">>(k: K, v: Omit<MockTutor, "id">[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleFile = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => set("photo", reader.result as string);
    reader.readAsDataURL(file);
  };

  const submit = () => {
    if (!form.name || !form.email || !form.designation) {
      toast.error("Name, designation and email are required");
      return;
    }
    if (!form.email.includes("@")) {
      toast.error("Enter a valid email");
      return;
    }
    onSubmit?.(form);
    onOpenChange(false);
  };

  const title =
    mode === "create" ? "Add new tutor" : mode === "edit" ? "Edit tutor" : "Tutor profile";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Tutors are reusable — once added, you can assign them to any course."
              : mode === "edit"
              ? "Update the tutor's profile."
              : "Read-only view of this tutor."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Photo drop zone */}
          <div
            onDragOver={(e) => {
              if (readOnly) return;
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              if (readOnly) return;
              e.preventDefault();
              setDragOver(false);
              handleFile(e.dataTransfer.files?.[0]);
            }}
            className={`flex items-center gap-4 rounded-lg border-2 border-dashed p-3 transition ${
              dragOver ? "border-accent bg-accent/5" : "border-border"
            }`}
          >
            <Avatar className="h-16 w-16">
              <AvatarImage src={form.photo} alt={form.name} />
              <AvatarFallback>{form.name?.[0]?.toUpperCase() ?? "T"}</AvatarFallback>
            </Avatar>
            <div className="flex-1 text-sm">
              <p className="font-medium">Profile photo</p>
              <p className="text-xs text-muted-foreground">Drag & drop, or click to upload</p>
            </div>
            {!readOnly && (
              <>
                {form.photo && (
                  <Button variant="ghost" size="icon" onClick={() => set("photo", "")}>
                    <X className="h-4 w-4" />
                  </Button>
                )}
                <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
                  <Upload className="mr-1 h-3.5 w-3.5" />
                  Upload
                </Button>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
              </>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Full name</Label>
              <Input value={form.name} onChange={(e) => set("name", e.target.value)} disabled={readOnly} />
            </div>
            <div className="space-y-1.5">
              <Label>Designation</Label>
              <Input
                value={form.designation}
                onChange={(e) => set("designation", e.target.value)}
                disabled={readOnly}
                placeholder="e.g. Lead Instructor"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                disabled={readOnly}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Phone</Label>
              <Input
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                disabled={readOnly}
              />
            </div>
            <div className="col-span-2 space-y-1.5">
              <Label>Short bio</Label>
              <Textarea
                value={form.bio}
                onChange={(e) => set("bio", e.target.value)}
                disabled={readOnly}
                rows={3}
                placeholder="A short professional bio shown to students."
              />
            </div>
            <div className="space-y-1.5">
              <Label>Experience (optional)</Label>
              <Input
                value={form.experience ?? ""}
                onChange={(e) => set("experience", e.target.value)}
                disabled={readOnly}
                placeholder="e.g. 10 years"
              />
            </div>
            <div className="space-y-1.5">
              <Label>LinkedIn (optional)</Label>
              <Input
                value={form.socials?.linkedin ?? ""}
                onChange={(e) => set("socials", { ...form.socials, linkedin: e.target.value })}
                disabled={readOnly}
                placeholder="https://linkedin.com/in/…"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Twitter (optional)</Label>
              <Input
                value={form.socials?.twitter ?? ""}
                onChange={(e) => set("socials", { ...form.socials, twitter: e.target.value })}
                disabled={readOnly}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Website (optional)</Label>
              <Input
                value={form.socials?.website ?? ""}
                onChange={(e) => set("socials", { ...form.socials, website: e.target.value })}
                disabled={readOnly}
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {readOnly ? "Close" : "Cancel"}
          </Button>
          {!readOnly && (
            <Button onClick={submit}>{mode === "create" ? "Create tutor" : "Save changes"}</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}