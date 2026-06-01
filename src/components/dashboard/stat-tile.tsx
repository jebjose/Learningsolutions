import { ReactNode } from "react";
import { Card } from "../ui/card";

export function StatTile({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: ReactNode;
}) {
  return (
    <Card className="flex items-center justify-between p-4">
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-2xl font-bold tabular-nums">{value}</div>
      </div>
      <div className="grid h-9 w-9 place-items-center rounded-lg bg-muted">
        {icon}
      </div>
    </Card>
  );
}