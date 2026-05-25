import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, Lock, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CourseVideo } from "@/lib/admin-mock";

interface Props {
  courseId: string;
  videos: CourseVideo[];
  activeId: string;
  completedIds: string[];
}

export function LessonPlaylist({ courseId, videos, activeId, completedIds }: Props) {
  const completed = completedIds.length;
  return (
    <aside className="lg:sticky lg:top-4 lg:self-start">
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="border-b p-4">
          <h2 className="text-sm font-semibold">Course videos</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {completed} of {videos.length} completed
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-accent transition-all"
              style={{ width: `${videos.length ? (completed / videos.length) * 100 : 0}%` }}
            />
          </div>
        </div>
        <div className="max-h-[calc(100vh-12rem)] overflow-y-auto">
          <ul className="space-y-1 p-2">
            {videos.map((v, i) => (
              <PlaylistItem
                key={v.id}
                courseId={courseId}
                video={v}
                index={i}
                active={v.id === activeId}
                completed={completedIds.includes(v.id)}
              />
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}

interface ItemProps {
  courseId: string;
  video: CourseVideo;
  index: number;
  active: boolean;
  completed: boolean;
}

function PlaylistItem({ courseId, video, index, active, completed }: ItemProps) {
  const ref = useRef<HTMLLIElement | null>(null);
  useEffect(() => {
    if (active) ref.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [active]);

  const inner = (
    <div className="flex items-start gap-3">
      <div className="mt-0.5">
        {video.locked ? (
          <Lock className="h-4 w-4 text-muted-foreground" />
        ) : completed ? (
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
        ) : (
          <PlayCircle className={cn("h-4 w-4", active ? "text-accent" : "text-muted-foreground")} />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-1.5">
          <span className="text-[10px] tabular-nums text-muted-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className={cn("truncate text-sm", active && "font-semibold")}>{video.title}</p>
        </div>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{video.duration}</p>
      </div>
    </div>
  );

  return (
    <li ref={ref}>
      {video.locked ? (
        <div className="block cursor-not-allowed rounded-lg px-3 py-2.5 opacity-60">{inner}</div>
      ) : (
        <Link
          to="/learn/course/$courseId/video/$videoId"
          params={{ courseId, videoId: video.id }}
          className={cn(
            "block rounded-lg px-3 py-2.5 transition-colors",
            active
              ? "bg-accent/10 ring-1 ring-accent/40"
              : "hover:bg-muted",
          )}
        >
          {inner}
        </Link>
      )}
    </li>
  );
}