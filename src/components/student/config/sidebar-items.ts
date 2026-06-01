import { BookOpen, LayoutDashboard, Receipt, Settings, User } from "lucide-react";

export  const studentSidebarItems = [
    {
        title: "Dashboard",
        icon: LayoutDashboard,
        url: "/dashboard"
    },
    {
        title: "My Courses",
        icon: BookOpen,
        url: "/my-courses"
    },
    {
        title: "My Profile",
        icon: User,
        url: "/profile"
    },
    {
        title: "Order History",
        icon: Receipt,
        url: "/orders"
    },
    {
        title: "Settings",
        icon: Settings,
        url: "/settings"
    }
] as const;