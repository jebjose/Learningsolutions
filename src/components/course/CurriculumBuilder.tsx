import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Button } from "@/components/ui/button";
import { Plus, Video as VideoIcon } from "lucide-react";
import { useCourseStore } from "@/lib/course-store";
import { VideoRow } from "./VideoRow";

export function CurriculumBuilder() {
  const videos = useCourseStore((s) => s.course.videos);
  const addVideo = useCourseStore((s) => s.addVideo);
  const reorderVideos = useCourseStore((s) => s.reorderVideos);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const handleDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const ids = videos.map((v) => v.id);
    const oldIdx = ids.indexOf(String(active.id));
    const newIdx = ids.indexOf(String(over.id));
    if (oldIdx < 0 || newIdx < 0) return;
    const next = [...ids];
    next.splice(newIdx, 0, next.splice(oldIdx, 1)[0]);
    reorderVideos(next);
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Course videos</h2>
          <p className="text-sm text-muted-foreground">
            A flat, ordered list of videos. Drag to reorder. Toggle the lock icon to mark a video as paid-only.
          </p>
        </div>
        <Button onClick={addVideo} size="sm">
          <Plus className="mr-1 h-4 w-4" /> Add video
        </Button>
      </div>

      {videos.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-muted/30 p-10 text-center">
          <VideoIcon className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
          <h3 className="font-medium">Start adding videos</h3>
          <p className="mb-4 mt-1 text-sm text-muted-foreground">
            Build the course as a clean ordered playlist — no sections, no nesting.
          </p>
          <Button onClick={addVideo} variant="outline">
            <Plus className="mr-1 h-4 w-4" /> Add your first video
          </Button>
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={videos.map((v) => v.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-3">
              {videos.map((v, i) => (
                <VideoRow key={v.id} video={v} index={i} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </section>
  );
}