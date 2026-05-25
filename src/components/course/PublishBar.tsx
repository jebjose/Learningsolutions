import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useCourseStore } from "@/lib/course-store";
import { Check, Loader2, Rocket } from "lucide-react";
import { toast } from "sonner";

export function PublishBar() {
  const course = useCourseStore((s) => s.course);
  const markSaved = useCourseStore((s) => s.markSaved);
  const publish = useCourseStore((s) => s.publish);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!course.dirty) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => markSaved(), 1200);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [course, markSaved]);

  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (course.dirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [course.dirty]);

  const canPublish = course.title.trim().length > 0 && course.videos.length > 0;

  const onPublish = () => {
    if (!canPublish) {
      toast.error("Add a title and at least one video");
      return;
    }
    publish();
    toast.success("Course published");
  };

  const status = course.dirty ? (
    <span className="flex items-center gap-1.5 text-muted-foreground">
      <Loader2 className="h-3.5 w-3.5 animate-spin" /> Saving…
    </span>
  ) : course.lastSavedAt ? (
    <span className="flex items-center gap-1.5 text-emerald-600">
      <Check className="h-3.5 w-3.5" /> All changes saved
    </span>
  ) : (
    <span className="text-muted-foreground">No changes yet</span>
  );

  return (
    <div className="sticky bottom-0 left-0 right-0 z-20 border-t bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <div className="text-xs">{status}</div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => markSaved()} disabled={!course.dirty}>
            Save draft
          </Button>
          <Button size="sm" onClick={onPublish}>
            <Rocket className="mr-1 h-4 w-4" />
            {course.published ? "Update" : "Publish"}
          </Button>
        </div>
      </div>
    </div>
  );
}