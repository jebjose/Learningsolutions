import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft, Lock, LockOpen, Plus, Trash2, Save, GripVertical, Eye, Pencil, Check, X,
} from "lucide-react";
import { mockCourses, formatVideoTotal, type CourseVideo } from "@/lib/admin-mock";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/_layout/courses/$courseId/edit")({
  component: EditCoursePage,
});

const uid = () => Math.random().toString(36).slice(2, 10);

function EditCoursePage() {
  const { courseId } = Route.useParams();
  const navigate = useNavigate();
  const course = useMemo(() => mockCourses.find((c) => c.id === courseId), [courseId]);

  const [title, setTitle] = useState(course?.title ?? "");
  const [shortDescription, setShortDescription] = useState(course?.shortDescription ?? "");
  const [description, setDescription] = useState(course?.description ?? "");
  const [videos, setVideos] = useState<CourseVideo[]>(course?.videos ?? []);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftDuration, setDraftDuration] = useState("");

  if (!course) {
    return (
      <div className="space-y-6">
        <PageHeader title="Course not found" description="The course you're trying to edit doesn't exist." />
        <Button asChild variant="outline">
          <Link to="/admin/courses"><ArrowLeft className="mr-2 h-4 w-4" />Back to courses</Link>
        </Button>
      </div>
    );
  }

  const addVideo = () => {
    const id = uid();
    setVideos((vs) => [...vs, { id, title: `New video ${vs.length + 1}`, duration: "00:00", locked: false }]);
    setEditingId(id);
    setDraftTitle(`New video ${videos.length + 1}`);
    setDraftDuration("00:00");
  };

  const deleteVideo = (id: string) => {
    setVideos((vs) => vs.filter((v) => v.id !== id));
    if (editingId === id) setEditingId(null);
    toast.success("Video removed");
  };

  const startEdit = (v: CourseVideo) => {
    setEditingId(v.id);
    setDraftTitle(v.title);
    setDraftDuration(v.duration);
  };

  const saveEdit = () => {
    if (!editingId) return;
    const t = draftTitle.trim();
    if (!t) {
      toast.error("Title cannot be empty");
      return;
    }
    setVideos((vs) => vs.map((v) => v.id === editingId ? { ...v, title: t, duration: draftDuration.trim() || "00:00" } : v));
    setEditingId(null);
  };

  const toggleLock = (id: string) => {
    setVideos((vs) => vs.map((v) => v.id === id ? { ...v, locked: !v.locked } : v));
  };

  const move = (id: string, dir: -1 | 1) => {
    setVideos((vs) => {
      const i = vs.findIndex((v) => v.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= vs.length) return vs;
      const next = [...vs];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  };

  const savePage = () => {
    // Mock persist — in-memory only.
    course.title = title;
    course.shortDescription = shortDescription;
    course.description = description;
    course.videos = videos;
    toast.success("Course saved");
  };

  return (
    <div className="space-y-6 pb-24">
      <PageHeader
        title="Edit course"
        description="Update course details, rename or reorder videos, and save your changes."
        actions={
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/courses"><ArrowLeft className="mr-1 h-4 w-4" />All courses</Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link to="/admin/courses/$courseId" params={{ courseId: course.id }}>
                <Eye className="mr-1 h-4 w-4" />Preview
              </Link>
            </Button>
            <Button size="sm" onClick={savePage}>
              <Save className="mr-1 h-4 w-4" />Save changes
            </Button>
          </div>
        }
      />

      {/* Hero */}
      <Card className="grid gap-6 p-6 md:grid-cols-[1fr_360px] md:p-8">
        <div className="space-y-4">
          <div className="text-xs text-muted-foreground">
            <Link to="/admin/courses" className="hover:text-foreground">Courses</Link>
            <span className="mx-1.5">/</span>
            <span>Editing</span>
          </div>
          <div className="space-y-2">
            <Label htmlFor="course-title">Course title</Label>
            <Input
              id="course-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-11 text-base font-semibold md:text-lg"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="course-short">Short description</Label>
            <Textarea
              id="course-short"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              className="min-h-20"
            />
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border bg-muted shadow-sm">
          <img src={course.thumbnail} alt={course.title} className="aspect-video w-full object-cover" />
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Course content editor */}
          <Card className="p-6">
            <div className="mb-4 flex items-baseline justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Course content</h2>
                <p className="text-xs text-muted-foreground">
                  {videos.length} videos · {formatVideoTotal(videos)} · Click a video to rename or change duration.
                </p>
              </div>
              <Button size="sm" onClick={addVideo}>
                <Plus className="mr-1 h-4 w-4" />Add video
              </Button>
            </div>

            {videos.length === 0 ? (
              <div className="rounded-lg border border-dashed bg-muted/30 p-10 text-center text-sm text-muted-foreground">
                No videos yet. Click <span className="font-medium text-foreground">Add video</span> to start.
              </div>
            ) : (
              <ul className="divide-y rounded-lg border">
                {videos.map((vid, i) => {
                  const isEditing = editingId === vid.id;
                  return (
                    <li key={vid.id} className="group px-3 py-2.5 sm:px-4 sm:py-3">
                      {isEditing ? (
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                          <span className="w-6 shrink-0 tabular-nums text-xs text-muted-foreground">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <Input
                            value={draftTitle}
                            onChange={(e) => setDraftTitle(e.target.value)}
                            placeholder="Video title"
                            className="h-9 flex-1"
                            autoFocus
                            onKeyDown={(e) => {
                              if (e.key === "Enter") saveEdit();
                              if (e.key === "Escape") setEditingId(null);
                            }}
                          />
                          <Input
                            value={draftDuration}
                            onChange={(e) => setDraftDuration(e.target.value)}
                            placeholder="mm:ss"
                            className="h-9 w-full sm:w-24"
                          />
                          <div className="flex shrink-0 items-center gap-1">
                            <Button size="sm" onClick={saveEdit}>
                              <Check className="mr-1 h-4 w-4" />Save
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-3 text-sm">
                          <div className="flex min-w-0 flex-1 items-center gap-2">
                            <div className="hidden flex-col text-muted-foreground sm:flex">
                              <button
                                onClick={() => move(vid.id, -1)}
                                className="leading-none hover:text-foreground disabled:opacity-30"
                                disabled={i === 0}
                                aria-label="Move up"
                              >
                                <GripVertical className="h-4 w-4" />
                              </button>
                            </div>
                            <span className="w-6 shrink-0 tabular-nums text-xs text-muted-foreground">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {vid.locked ? (
                              <Lock className="h-4 w-4 shrink-0 text-muted-foreground" />
                            ) : (
                              <LockOpen className="h-4 w-4 shrink-0 text-accent" />
                            )}
                            <button
                              onClick={() => startEdit(vid)}
                              className="min-w-0 flex-1 truncate text-left text-foreground hover:underline"
                              title="Click to rename"
                            >
                              {vid.title}
                            </button>
                          </div>
                          <div className="flex shrink-0 items-center gap-1">
                            <span className="mr-1 text-xs text-muted-foreground">{vid.duration}</span>
                            <Button size="sm" variant="ghost" onClick={() => startEdit(vid)} title="Rename">
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => toggleLock(vid.id)}
                              title={vid.locked ? "Make free" : "Mark as paid"}
                            >
                              {vid.locked ? <Lock className="h-4 w-4" /> : <LockOpen className="h-4 w-4" />}
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => deleteVideo(vid.id)}
                              className="text-muted-foreground hover:text-destructive"
                              title="Delete video"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="mt-4 flex justify-end">
              <Button variant="outline" size="sm" onClick={addVideo}>
                <Plus className="mr-1 h-4 w-4" />Add another video
              </Button>
            </div>
          </Card>

          {/* About */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold">About this course</h2>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-3 min-h-40"
              placeholder="Full course description"
            />
          </Card>
        </div>

        {/* Sidebar summary */}
        <div>
          <Card className="sticky top-6 space-y-4 p-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Status</p>
              <Badge className="mt-1.5" variant={course.status === "Published" ? "default" : "secondary"}>
                {course.status}
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-3 border-t pt-4 text-sm">
              <div>
                <div className="text-xs text-muted-foreground">Videos</div>
                <div className="font-semibold">{videos.length}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Duration</div>
                <div className="font-semibold">{formatVideoTotal(videos)}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Free videos</div>
                <div className="font-semibold">{videos.filter((v) => !v.locked).length}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Paid videos</div>
                <div className="font-semibold">{videos.filter((v) => v.locked).length}</div>
              </div>
            </div>
            <div className="space-y-2 border-t pt-4">
              <Button className="w-full" onClick={savePage}>
                <Save className="mr-1 h-4 w-4" />Save changes
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => navigate({ to: "/admin/courses/$courseId", params: { courseId: course.id } })}
              >
                <Eye className="mr-1 h-4 w-4" />Preview course
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}