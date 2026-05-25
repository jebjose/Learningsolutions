import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, Pencil, Trash2, Users, Star, Video as VideoIcon } from "lucide-react";
import { formatINR, type MockCourse } from "@/lib/admin-mock";
import { toast } from "sonner";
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

export function CourseCard({ course }: { course: MockCourse }) {
  const navigate = useNavigate();
  const handleEdit = () =>
    navigate({ to: "/admin/courses/$courseId/edit", params: { courseId: course.id } });

  return (
    <Card className="group overflow-hidden p-0 transition-all hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-video overflow-hidden bg-muted">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <Badge className="absolute left-3 top-3" variant="secondary">
          Level {course.level}
        </Badge>
        <Badge
          className="absolute right-3 top-3"
          variant={course.isFree ? "default" : "secondary"}
        >
          {course.isFree ? "FREE" : formatINR(course.price)}
        </Badge>
      </div>
      <div className="p-4">
        <div className="text-xs font-medium uppercase tracking-wide text-accent">
          {course.category}
        </div>
        <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug">{course.title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">by {course.instructor}</p>

        <div className="mt-3 grid grid-cols-3 gap-2 border-t pt-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <VideoIcon className="h-3 w-3" />
            {course.videos.length} videos
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            {course.students.toLocaleString()}
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {course.rating}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-1.5">
          <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" onClick={handleEdit}>
            <Pencil className="mr-1 h-3 w-3" />
            Edit
          </Button>
          <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" asChild>
            <Link to="/admin/courses/$courseId" params={{ courseId: course.id }}>
              <Eye className="mr-1 h-3 w-3" />
              View
            </Link>
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 px-2 text-xs text-destructive hover:text-destructive"
              >
                <Trash2 className="mr-1 h-3 w-3" />
                Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete course?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently remove "{course.title}" and all its videos.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  onClick={() => toast.success(`"${course.title}" deleted.`)}
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </Card>
  );
}