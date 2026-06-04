import { Link, useRouterState } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { AuthButtons } from "./AuthButtons";

export function LandingHeader() {
  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  });

  const navClass = (path: string) =>
    pathname === path
      ? "relative text-base font-semibold text-brand"
      : "text-base font-medium text-brand-dark/80 hover:text-brand";

  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
      {/* Left */}
      <Logo />

      {/* Center */}
      <nav className="hidden items-center gap-12 md:flex">
        <Link to="/" className={navClass("/")}>
          Home
          {pathname === "/" && (
            <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded bg-brand" />
          )}
        </Link>

        <Link
          to="/testimonials"
          className={navClass("/testimonials")}
        >
          Testimonials
          {pathname === "/testimonials" && (
            <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded bg-brand" />
          )}
        </Link>

        <Link
          to="/about"
          className={navClass("/about")}
        >
          About
          {pathname === "/about" && (
            <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded bg-brand" />
          )}
        </Link>
      </nav>

      {/* Right */}
      <AuthButtons />
    </header>
  );
}