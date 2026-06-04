import { Users } from "lucide-react";

export function FloatingIcon({
  icon: Icon,
  className,
}: {
  icon: typeof Users;
  className?: string;
}) {
  return (
    <div
      className={`absolute flex h-14 w-14 items-center justify-center rounded-full bg-white/80 shadow-lg ring-1 ring-black/5 backdrop-blur ${className ?? ""}`}
    >
      <Icon className="h-6 w-6 text-brand" strokeWidth={2} />
    </div>
  );
}