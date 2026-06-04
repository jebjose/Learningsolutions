import { Link } from "@tanstack/react-router";
import { LogIn, UserPlus } from "lucide-react";

export function AuthButtons() {
  return (
    <div className="flex items-center gap-3">
      <Link
        to="/login"
        className="inline-flex items-center gap-2 rounded-lg border border-brand px-5 py-2 text-sm font-semibold text-brand hover:bg-brand/5"
      >
        Login
        <LogIn className="h-4 w-4" />
      </Link>

      <Link
        to="/signup"
        className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2 text-sm font-semibold text-brand-foreground hover:bg-brand/90"
      >
        Sign Up
        <UserPlus className="h-4 w-4" />
      </Link>
    </div>
  );
}