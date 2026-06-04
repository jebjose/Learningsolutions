import { Target } from "lucide-react";

export function ValueCard({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Target;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl bg-card p-6 shadow-[0_10px_30px_-15px_rgba(30,64,175,0.25)] ring-1 ring-black/5">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10">
        <Icon className="h-6 w-6 text-brand" strokeWidth={2.2} />
      </div>
      <h3 className="mt-4 text-lg font-bold text-brand-dark">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-brand-dark/70">{description}</p>
    </div>
  );
}