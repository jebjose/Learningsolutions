import { SidebarTrigger } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Moon, Search, Sun, LogOut, User } from "lucide-react";
import { useRouterState, Link, useNavigate } from "@tanstack/react-router";
import { useTheme } from "@/lib/theme";
import { useAdminAuth } from "@/lib/admin-auth";

const titles: Record<string, string> = {
  "/admin/dashboard": "Dashboard",
  "/admin/users": "Students",
  "/admin/courses": "Courses",
  "/admin/courses/new": "Add Course",
  "/admin/settings": "Settings",
};

export function AdminHeader() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { theme, toggle } = useTheme();
  const { user, logout } = useAdminAuth();
  const navigate = useNavigate();
  const title = titles[path] ?? "Admin";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md md:px-6">
      <SidebarTrigger className="md:-ml-1" />
      <div className="hidden flex-col md:flex">
        <div className="text-xs text-muted-foreground">
          <Link to="/admin/dashboard" className="hover:text-foreground">Admin</Link>
          <span className="mx-1.5">/</span>
          <span className="text-foreground">{title}</span>
        </div>
        <h2 className="text-sm font-semibold leading-tight">{title}</h2>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search courses, users…" className="h-9 w-64 pl-9" />
        </div>

        <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-full p-1 transition-colors hover:bg-muted">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://i.pravatar.cc/100?img=8" />
                <AvatarFallback>{user?.name?.[0] ?? "A"}</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="text-sm font-semibold">{user?.name ?? "Admin"}</span>
                <span className="text-xs font-normal text-muted-foreground">{user?.email}</span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate({ to: "/admin/settings" })}>
              <User className="mr-2 h-4 w-4" /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                logout();
                navigate({ to: "/admin/login" });
              }}
            >
              <LogOut className="mr-2 h-4 w-4" /> Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}