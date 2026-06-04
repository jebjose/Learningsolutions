import { Link } from "@tanstack/react-router";
import icon from "@/assets/icon.png";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/10">
        <img
          src={icon}
          alt="Iris Academy"
          className="h-10 w-10 object-contain"
        />
      </div>

      <div className="leading-none">
        <div className="text-2xl font-extrabold tracking-tight text-brand-dark">
          IRIS
        </div>

        <div className="text-[10px] font-semibold tracking-[0.25em] text-brand-dark/80">
          ACADEMY
        </div>
      </div>
    </Link>
  );
}