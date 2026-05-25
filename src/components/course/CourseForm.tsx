import { useCourseStore } from "@/lib/course-store";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";
import { ImagePlus } from "lucide-react";
import { useRef } from "react";
import { useTutorStore } from "@/lib/tutor-store";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const CATEGORIES = ["Ophthalmic Training", "Optical Workshop", "Customer Service"];

export function CourseForm() {
  const course = useCourseStore((s) => s.course);
  const setField = useCourseStore((s) => s.setCourseField);
  const tutors = useTutorStore((s) => s.tutors);
  const selectedTutor = tutors.find((t) => t.id === course.tutorId);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleThumb = (f: File | undefined) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setField("thumbnail", reader.result as string);
    reader.readAsDataURL(f);
  };

  return (
    <Card className="p-6 shadow-sm md:p-8">
      <div className="grid gap-6 md:grid-cols-[220px_1fr]">
        <div>
          <Label className="mb-2 block">Course thumbnail</Label>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg border-2 border-dashed bg-muted/40 transition hover:bg-muted"
          >
            {course.thumbnail ? (
              <img src={course.thumbnail} alt="thumbnail" className="h-full w-full object-cover" />
            ) : (
              <div className="flex flex-col items-center text-muted-foreground">
                <ImagePlus className="mb-1 h-8 w-8" />
                <span className="text-xs">Upload image</span>
              </div>
            )}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleThumb(e.target.files?.[0])}
          />
        </div>

        <div className="space-y-5">
          <div>
            <Label htmlFor="title">Course title</Label>
            <Input
              id="title"
              value={course.title}
              onChange={(e) => setField("title", e.target.value)}
              placeholder="e.g. Ophthalmic Lens Technician Course — Level 1"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="subtitle">Short description</Label>
            <Input
              id="subtitle"
              value={course.subtitle}
              onChange={(e) => setField("subtitle", e.target.value)}
              placeholder="A one-line summary students will see in cards"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="description">Full description</Label>
            <Textarea
              id="description"
              value={course.description}
              onChange={(e) => setField("description", e.target.value)}
              placeholder="What will students learn? Who is this course for?"
              rows={5}
              className="mt-1.5 resize-none"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <Label>Category</Label>
              <Select value={course.category} onValueChange={(v) => setField("category", v)}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Level</Label>
              <Select
                value={String(course.level)}
                onValueChange={(v) => setField("level", Number(v) as 1 | 2 | 3)}
              >
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Level 1</SelectItem>
                  <SelectItem value="2">Level 2</SelectItem>
                  <SelectItem value="3">Level 3</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="language">Language</Label>
              <Input
                id="language"
                value={course.language}
                onChange={(e) => setField("language", e.target.value)}
                placeholder="English / Hindi"
                className="mt-1.5"
              />
            </div>
          </div>
          <div className="grid items-end gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="price">Price (₹)</Label>
              <Input
                id="price"
                type="number"
                min={0}
                value={course.price}
                onChange={(e) => setField("price", Number(e.target.value || 0))}
                disabled={course.isFree}
                className="mt-1.5"
                placeholder="0"
              />
            </div>
            <div className="flex items-center gap-3 rounded-md border px-3 py-2">
              <Switch
                id="isFree"
                checked={course.isFree}
                onCheckedChange={(v) => {
                  setField("isFree", v);
                  if (v) setField("price", 0);
                }}
              />
              <Label htmlFor="isFree" className="cursor-pointer">
                This course is free
              </Label>
            </div>
          </div>

          <div>
            <Label>Tutor</Label>
            <Select
              value={course.tutorId ?? ""}
              onValueChange={(v) => setField("tutorId", v)}
            >
              <SelectTrigger className="mt-1.5">
                <SelectValue placeholder="Select a tutor" />
              </SelectTrigger>
              <SelectContent>
                {tutors.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.name} — {t.designation}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedTutor && (
              <div className="mt-2 flex items-center gap-3 rounded-md border bg-muted/40 p-2.5">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={selectedTutor.photo} />
                  <AvatarFallback>{selectedTutor.name[0]}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 text-sm">
                  <div className="truncate font-medium">{selectedTutor.name}</div>
                  <div className="truncate text-xs text-muted-foreground">
                    {selectedTutor.designation}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}