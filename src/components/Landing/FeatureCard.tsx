import { Users } from "lucide-react";

export function FeatureCard({
  icon: Icon,
  label,
}: {
  icon: typeof Users;
  label: string;
}) {
  return (
    <div className="flex w-24 flex-col items-center gap-2 rounded-xl bg-card p-3 text-center shadow-[0_6px_20px_-10px_rgba(30,64,175,0.18)] ring-1 ring-black/[0.03]">
      <Icon className="h-5 w-5 text-brand" strokeWidth={2.2} />
      <p className="text-[11px] font-semibold leading-tight text-brand-dark">{label}</p>
    </div>
  );
}
