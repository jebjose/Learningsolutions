import { createFileRoute, Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Eye, Pencil, PlusCircle, Search, Trash2 } from "lucide-react";
import { formatINR, mockCourses, type MockCourse } from "@/lib/admin-mock";
import { toast } from "sonner";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/admin/_layout/courses")({
  component: CoursesPage,
});

function CoursesPage() {
  const navigate = useNavigate();
  const pathname = useLocation({ select: (location) => location.pathname });
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<string>("all");
  const [access, setAccess] = useState<string>("all");
  const [deleteTarget, setDeleteTarget] = useState<MockCourse | null>(null);


  const filtered = useMemo(
    () =>
      mockCourses.filter((c) =>
        (q === "" || c.title.toLowerCase().includes(q.toLowerCase())) &&
        (level === "all" || String(c.level) === level) &&
        (access === "all" || (access === "free" ? c.isFree : !c.isFree)),
      ),
    [q, level, access],
  );

  if (pathname !== "/admin/courses") return <Outlet />;

  return (
    <div>
      <PageHeader
        title="All Courses"
        description={`${filtered.length} courses`}
        actions={
          <Button size="sm" asChild>
            <Link to="/admin/courses/new"><PlusCircle className="mr-2 h-4 w-4" />Add course</Link>
          </Button>
        }
      />
      <Card className="p-4">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses…" className="pl-9" />
          </div>
          <Select value={level} onValueChange={setLevel}>
            <SelectTrigger className="w-36"><SelectValue placeholder="Level" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All levels</SelectItem>
              <SelectItem value="1">Level 1</SelectItem>
              <SelectItem value="2">Level 2</SelectItem>
              <SelectItem value="3">Level 3</SelectItem>
            </SelectContent>
          </Select>
          <Select value={access} onValueChange={setAccess}>
            <SelectTrigger className="w-36"><SelectValue placeholder="Access" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All access</SelectItem>
              <SelectItem value="free">Free</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                <TableHead>Level</TableHead>
                <TableHead className="text-right">Videos</TableHead>
                <TableHead className="text-right">Students</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead>Updated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => (
                <TableRow key={c.id} className="hover:bg-muted/40">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img src={c.thumbnail} alt="" className="h-10 w-16 rounded-md object-cover" />
                      <div>
                        <div className="font-medium">{c.title}</div>
                        <div className="text-xs text-muted-foreground">by {c.instructor}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell><Badge variant="secondary">Level {c.level}</Badge></TableCell>
                  <TableCell className="text-right">{c.videos.length}</TableCell>
                  <TableCell className="text-right">{c.students.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    {c.isFree ? <Badge>FREE</Badge> : <span className="font-medium">{formatINR(c.price)}</span>}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{c.updatedAt}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8"
                        onClick={() => navigate({ to: "/admin/courses/$courseId", params: { courseId: c.id } })}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8"
                        onClick={() => navigate({ to: "/admin/courses/$courseId/edit", params: { courseId: c.id } })}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => setDeleteTarget(c)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="py-12 text-center text-sm text-muted-foreground">
                    No courses match your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete course?</AlertDialogTitle>
            <AlertDialogDescription>
              "{deleteTarget?.title}" will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (deleteTarget) toast.success(`"${deleteTarget.title}" deleted.`);
                setDeleteTarget(null);
              }}
            >Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}