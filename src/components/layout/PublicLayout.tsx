import { Outlet } from "@tanstack/react-router";
import { LandingHeader } from "../Landing/LandingHeader";

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-hero-from to-hero-to">
      <LandingHeader />

      <main className="mx-auto max-w-7xl px-6 pb-20 pt-8">
        <Outlet />
      </main>
    </div>
  );
}