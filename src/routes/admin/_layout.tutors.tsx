import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  MoreHorizontal,
  Pencil,
  Search,
  Trash2,
  UserPlus,
} from "lucide-react";
import { useTutorStore } from "@/lib/tutor-store";
import { mockCourses, type MockTutor } from "@/lib/admin-mock";
import { TutorFormDialog } from "@/components/admin/TutorFormDialog";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/_layout/tutors")({
  component: TutorsPage,
});

const PAGE_SIZE = 8;

function TutorsPage() {
  const tutors = useTutorStore((s) => s.tutors);
  const addTutor = useTutorStore((s) => s.addTutor);
  const updateTutor = useTutorStore((s) => s.updateTutor);
  const deleteTutor = useTutorStore((s) => s.deleteTutor);

  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [addOpen, setAddOpen] = useState(false);
  const [dialog, setDialog] = useState<{
    open: boolean;
    mode: "view" | "edit";
    tutor?: MockTutor;
  }>({ open: false, mode: "view" });
  const [deleteTarget, setDeleteTarget] = useState<MockTutor | null>(null);

  const courseCountByTutor = useMemo(() => {
    const map: Record<string, number> = {};
    mockCourses.forEach((c) => {
      if (c.tutorId) map[c.tutorId] = (map[c.tutorId] ?? 0) + 1;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const needle = q.toLowerCase();
    return tutors.filter(
      (t) =>
        t.name.toLowerCase().includes(needle) ||
        t.email.toLowerCase().includes(needle) ||
        t.designation.toLowerCase().includes(needle),
    );
  }, [tutors, q]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <div>
      <PageHeader
        title="Tutors"
        description={`${tutors.length} tutors`}
        actions={
          <Button size="sm" onClick={() => setAddOpen(true)}>
            <UserPlus className="mr-2 h-4 w-4" />
            Add tutor
          </Button>
        }
      />
      <Card className="p-4">
        <div className="mb-4 flex items-center gap-2">
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
              placeholder="Search tutors…"
              className="pl-9"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tutor</TableHead>
                <TableHead className="hidden md:table-cell">Designation</TableHead>
                <TableHead className="hidden lg:table-cell">Email</TableHead>
                <TableHead className="hidden lg:table-cell">Phone</TableHead>
                <TableHead className="text-right">Courses</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((t) => (
                <TableRow key={t.id} className="hover:bg-muted/40">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={t.photo} />
                        <AvatarFallback>{t.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="truncate font-medium">{t.name}</div>
                        <div className="truncate text-xs text-muted-foreground md:hidden">
                          {t.designation}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">
                    {t.designation}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground lg:table-cell">
                    {t.email}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground lg:table-cell">
                    {t.phone}
                  </TableCell>
                  <TableCell className="text-right">
                    {courseCountByTutor[t.id] ?? 0}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={t.status === "Active" ? "default" : "secondary"}
                      className={t.status === "Active" ? "" : "opacity-70"}
                    >
                      {t.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => setDialog({ open: true, mode: "view", tutor: t })}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setDialog({ open: true, mode: "edit", tutor: t })}
                        >
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onClick={() => setDeleteTarget(t)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {visible.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="py-10 text-center text-sm text-muted-foreground"
                  >
                    No tutors found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Showing {visible.length} of {filtered.length} tutors
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={current <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-xs text-muted-foreground">
              Page {current} of {pageCount}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={current >= pageCount}
              onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      <TutorFormDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        mode="create"
        onSubmit={(data) => {
          addTutor(data);
          toast.success(`Tutor ${data.name} added`);
        }}
      />
      <TutorFormDialog
        open={dialog.open}
        onOpenChange={(v) => setDialog((d) => ({ ...d, open: v }))}
        mode={dialog.mode}
        tutor={dialog.tutor}
        onSubmit={(data) => {
          if (dialog.tutor) {
            updateTutor(dialog.tutor.id, data);
            toast.success("Tutor updated");
          }
        }}
      />
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete tutor?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteTarget?.name} will be removed. Courses assigned to this tutor will become
              unassigned.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (deleteTarget) {
                  deleteTutor(deleteTarget.id);
                  toast.success("Tutor deleted");
                  setDeleteTarget(null);
                }
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}