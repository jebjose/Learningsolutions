import { GraduationCap, LogOut } from "lucide-react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../ui/sidebar";
import { useStudentAuth } from "@/lib/student-auth";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { studentSidebarItems  } from "./config/sidebar-items";

export default function StudentSidebar() {
    const pathname = useRouterState({ select: (s) => s.location.pathname });
    const navigate = useNavigate();
    const logout = useStudentAuth((s) => s.logout);

    return (
          <Sidebar collapsible="icon">
      <SidebarHeader>
        <Link to="/dashboard" className="flex items-center gap-2 px-2 py-1.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <GraduationCap className="h-4 w-4" />
          </span>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-semibold leading-none">IRIS Academy</span>
            <span className="text-[11px] text-muted-foreground">Student Portal</span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
    
			          <SidebarMenu>
                        {studentSidebarItems.map((item) => {
                            const active =
                            item.url === "/dashboard"
                                ? pathname === item.url
                                : pathname.startsWith(item.url);
                            return (
                                <SidebarMenuItem key={item.url}>
                                    <SidebarMenuButton 
                                    asChild 
                                    isActive={active}
                                    tooltip={item.title}
                                    >
                                        <Link to={item.url} className="flex items-center gap-2">
                                            <item.icon className="h-4 w-4" />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            );
                        })}
                    </SidebarMenu>
	
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => {
                logout();
                navigate({ to: "/login" });
              }}
              tooltip="Logout"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
    );

}