import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { GripVertical, Lock, LockOpen, Trash2 } from "lucide-react";
import { useCourseStore, type Video } from "@/lib/course-store";
import { VideoUploader } from "./VideoUploader";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface Props {
  video: Video;
  index: number;
}

export function VideoRow({ video, index }: Props) {
  const updateTitle = useCourseStore((s) => s.updateVideoTitle);
  const updateDuration = useCourseStore((s) => s.updateVideoDuration);
  const updateDescription = useCourseStore((s) => s.updateVideoDescription);
  const toggleLocked = useCourseStore((s) => s.toggleVideoLocked);
  const deleteVideo = useCourseStore((s) => s.deleteVideo);
  const [showDesc, setShowDesc] = useState(!!video.description);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: video.id });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
      }}
      className="space-y-3 rounded-xl border bg-card p-3 shadow-sm"
    >
      <div className="flex items-center gap-2">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab text-muted-foreground hover:text-foreground active:cursor-grabbing"
          aria-label="Drag video"
        >
          <GripVertical className="h-4 w-4" />
        </button>
        <span className="w-8 tabular-nums text-xs font-medium text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
        <Input
          value={video.title}
          onChange={(e) => updateTitle(video.id, e.target.value)}
          className="h-9 flex-1"
          placeholder="Video title"
        />
        <Input
          value={video.duration ?? ""}
          onChange={(e) => updateDuration(video.id, e.target.value)}
          className="h-9 w-24"
          placeholder="mm:ss"
        />
        <Button
          size="sm"
          variant="ghost"
          onClick={() => toggleLocked(video.id)}
          title={video.locked ? "Locked (paid)" : "Free preview"}
          className={video.locked ? "text-accent" : "text-muted-foreground"}
        >
          {video.locked ? <Lock className="h-4 w-4" /> : <LockOpen className="h-4 w-4" />}
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete video?</AlertDialogTitle>
              <AlertDialogDescription>
                Delete "{video.title}"? Its content will be permanently removed.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => deleteVideo(video.id)}>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <div className="pl-14">
        {showDesc ? (
          <Textarea
            value={video.description ?? ""}
            onChange={(e) => updateDescription(video.id, e.target.value)}
            placeholder="Video description (optional)"
            className="min-h-16 text-sm"
          />
        ) : (
          <button
            type="button"
            onClick={() => setShowDesc(true)}
            className="text-xs text-muted-foreground hover:text-foreground hover:underline"
          >
            + Add description
          </button>
        )}
      </div>

      <VideoUploader video={video} />
    </div>
  );
}