
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAdminAuth } from "@/lib/admin-auth";

export const Route = createFileRoute("/admin/_layout")({
  component: AdminLayout,
  beforeLoad: () => {
    if (typeof window === "undefined") return;
    if (!useAdminAuth.getState().isAuthenticated) {
      throw redirect({ to: "/admin/login" });
    }
  },
});

function AdminLayout() {
  return (
    <TooltipProvider>
       <SidebarProvider>
      <AdminSidebar />
      <SidebarInset>
        <AdminHeader />
        <main className="min-h-[calc(100vh-4rem)] p-4 md:p-6">
          <Outlet />
        </main>
      </SidebarInset>
      <Toaster richColors />
    </SidebarProvider>
    </TooltipProvider>
  );
}