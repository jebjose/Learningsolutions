import { useEffect } from "react";
import { createFileRoute, Outlet, useNavigate, useRouterState, Link } from "@tanstack/react-router";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useStudentAuth } from "@/lib/student-auth";
import { useEnrollmentStore } from "@/lib/enrollment-store";
import { mockCourses } from "@/lib/admin-mock";
import StudentSidebar from "@/components/student/StudentSidebar";
import { TooltipProvider } from "@/components/ui/tooltip";

export const Route = createFileRoute("/_student")({
  component: StudentLayout,
});

const TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/my-courses": "My Courses",
  "/profile": "My Profile",
  "/orders": "Order History",
  "/settings": "Settings",
};
/* eslint-disable react-refresh/only-export-components */
function StudentLayout() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useStudentAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const enrollFree = useEnrollmentStore((s) => s.enrollFree);

  useEffect(() => {
    if (!isAuthenticated) navigate({ to: "/login", replace: true });
  }, [isAuthenticated, navigate]);

  // Auto-enroll every student into all free courses by default.
  useEffect(() => {
    if (!user) return;
    mockCourses.filter((c) => c.isFree).forEach((c) => enrollFree(user.id, c.id));
  }, [user, enrollFree]);

  if (!user) return null;
  const title = TITLES[pathname] ?? "Dashboard";
  const initials = user.name.slice(0, 2).toUpperCase();

  return (
    <TooltipProvider>
      <SidebarProvider>
      <StudentSidebar />
      <SidebarInset className="bg-muted/30">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur md:px-6">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-5" />
          <h1 className="text-sm font-semibold tracking-tight md:text-base">{title}</h1>
          <div className="ml-auto flex items-center gap-3">
            <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
              <Link to="/courses">Browse catalog</Link>
            </Button>
            <Link to="/profile" className="flex items-center gap-2 rounded-full pl-1 pr-2 hover:bg-muted">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-accent text-accent-foreground text-xs">{initials}</AvatarFallback>
              </Avatar>
              <span className="hidden text-xs font-medium sm:inline">{user.name}</span>
            </Link>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-8 md:py-8">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
    </TooltipProvider>
    
  );
}