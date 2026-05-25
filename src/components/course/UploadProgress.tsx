import { Progress } from "@/components/ui/progress";

export function UploadProgress({ value, label }: { value: number; label?: string }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{label ?? "Uploading…"}</span>
        <span className="tabular-nums">{value}%</span>
      </div>
      <Progress value={value} className="h-1.5" />
    </div>
  );
}