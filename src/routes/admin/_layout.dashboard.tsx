import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ArrowRight, MoreHorizontal, PlusCircle, UserPlus, Eye, Pencil, Calendar } from "lucide-react";
import { mockCourses, mockUsers, type MockUser } from "@/lib/admin-mock";
import { useAdminAuth } from "@/lib/admin-auth";
import { StudentStatusBadge } from "@/components/admin/StudentStatusBadge";
import { StudentFormDialog } from "@/components/admin/StudentFormDialog";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/_layout/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const user = useAdminAuth((s) => s.user);
  const navigate = useNavigate();
  const [students, setStudents] = useState<MockUser[]>(mockUsers);
  const [addOpen, setAddOpen] = useState(false);
  const [dialog, setDialog] = useState<{ open: boolean; mode: "view" | "edit"; student?: MockUser }>({ open: false, mode: "view" });

  const latest = useMemo(
    () => [...students].sort((a, b) => b.joined.localeCompare(a.joined)).slice(0, 5),
    [students],
  );
  const recentCourses = useMemo(
    () => [...mockCourses].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3),
    [],
  );

  const updateStatus = (id: string, status: MockUser["status"]) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    toast.success("Status updated");
  };

  const saveStudent = (id: string, data: Partial<MockUser>) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
  };

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user?.name?.split(" ")[0] ?? "Admin"}`}
        description="Manage your students and courses at a glance."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => setAddOpen(true)}>
              <UserPlus className="mr-2 h-4 w-4" />Add new student
            </Button>
            <Button size="sm" asChild>
              <Link to="/admin/courses/new"><PlusCircle className="mr-2 h-4 w-4" />New course</Link>
            </Button>
          </>
        }
      />

      <Card className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold">Latest students</h2>
            <p className="text-xs text-muted-foreground">The 5 most recently registered students.</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => navigate({ to: "/admin/users" })}>
            View all <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead className="hidden md:table-cell">Phone</TableHead>
                <TableHead className="hidden sm:table-cell">Joined</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {latest.map((s) => (
                <TableRow key={s.id} className="hover:bg-muted/40">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={s.avatar} />
                        <AvatarFallback>{s.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="truncate font-medium">{s.name}</div>
                        <div className="truncate text-xs text-muted-foreground">{s.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">{s.phone}</TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">{s.joined}</TableCell>
                  <TableCell>
                    <Select value={s.status} onValueChange={(v) => updateStatus(s.id, v as MockUser["status"])}>
                      <SelectTrigger className="h-8 w-[130px] border-none bg-transparent p-0 shadow-none focus:ring-0">
                        <SelectValue asChild>
                          <StudentStatusBadge status={s.status} />
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Deactivate">Deactivate</SelectItem>
                        <SelectItem value="Cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setDialog({ open: true, mode: "view", student: s })}>
                          <Eye className="mr-2 h-4 w-4" />View
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setDialog({ open: true, mode: "edit", student: s })}>
                          <Pencil className="mr-2 h-4 w-4" />Edit
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      <div className="mt-8 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Recently released courses</h2>
          <p className="text-sm text-muted-foreground">Latest publishes from your instructors.</p>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link to="/admin/courses">View all <ArrowRight className="ml-1.5 h-3.5 w-3.5" /></Link>
        </Button>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        {recentCourses.map((c) => (
          <Card key={c.id} className="overflow-hidden p-0 transition-all hover:-translate-y-0.5 hover:shadow-md">
            <Link to="/admin/courses/$courseId" params={{ courseId: c.id }} className="block">
              <div className="aspect-video overflow-hidden bg-muted">
                <img src={c.thumbnail} alt={c.title} className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="p-4">
                <div className="text-xs font-medium uppercase tracking-wide text-accent">{c.category}</div>
                <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug">{c.title}</h3>
                <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                  Taught by {c.instructor}. A practical course covering everything you need to get started.
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />Released {c.publishedAt}
                </div>
              </div>
            </Link>
          </Card>
        ))}
      </div>

      <StudentFormDialog open={addOpen} onOpenChange={setAddOpen} mode="create" />
      <StudentFormDialog
        open={dialog.open}
        onOpenChange={(v) => setDialog((d) => ({ ...d, open: v }))}
        mode={dialog.mode}
        student={dialog.student}
        onSave={(data) => dialog.student && saveStudent(dialog.student.id, data)}
      />
    </div>
  );
}