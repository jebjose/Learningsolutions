import { Badge } from "@/components/ui/badge";
import type { MockUser } from "@/lib/admin-mock";
import { cn } from "@/lib/utils";

const styles: Record<MockUser["status"], string> = {
  Active: "bg-emerald-500/15 text-emerald-600 border-emerald-500/20 dark:text-emerald-400",
  Pending: "bg-amber-500/15 text-amber-600 border-amber-500/20 dark:text-amber-400",
  Deactivate: "bg-muted text-muted-foreground border-border",
  Cancelled: "bg-destructive/15 text-destructive border-destructive/20",
};

export function StudentStatusBadge({ status }: { status: MockUser["status"] }) {
  return (
    <Badge variant="outline" className={cn("font-medium", styles[status])}>
      {status}
    </Badge>
  );
}