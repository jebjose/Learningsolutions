import DashboardPage from "@/components/student/DashboardPage";
import { createFileRoute } from "@tanstack/react-router";


export const Route = createFileRoute("/_student/dashboard")({
  head: () => ({
    meta: [{ title: "Dashboard — IRIS Academy" }],
  }),
  component: DashboardPage,
});