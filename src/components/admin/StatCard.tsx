import { Card } from "@/components/ui/card";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { Sparkline } from "./Sparkline";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  value: string;
  growth: number;
  icon: LucideIcon;
  spark: number[];
  tone?: "accent" | "emerald" | "amber" | "blue";
};

const toneMap: Record<NonNullable<Props["tone"]>, string> = {
  accent: "var(--accent)",
  emerald: "oklch(0.7 0.16 160)",
  amber: "oklch(0.78 0.16 70)",
  blue: "oklch(0.65 0.18 250)",
};

export function StatCard({ title, value, growth, icon: Icon, spark, tone = "accent" }: Props) {
  const positive = growth >= 0;
  return (
    <Card className="group relative overflow-hidden p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{ background: `color-mix(in oklab, ${toneMap[tone]} 14%, transparent)`, color: toneMap[tone] }}
            >
              <Icon className="h-4 w-4" />
            </span>
            {title}
          </div>
          <div className="mt-3 text-2xl font-semibold tracking-tight text-foreground">{value}</div>
          <div className={cn("mt-1 flex items-center gap-1 text-xs font-medium", positive ? "text-emerald-600" : "text-destructive")}>
            {positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
            {Math.abs(growth)}% <span className="text-muted-foreground font-normal">vs last month</span>
          </div>
        </div>
        <Sparkline data={spark} color={toneMap[tone]} />
      </div>
    </Card>
  );
}