import { formatINR, mockCourses } from "@/lib/admin-mock";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Link } from "@tanstack/react-router";

export function CourseTile({ c }: { c: typeof mockCourses[number] }) {
  return (
    <Card className="flex flex-col overflow-hidden p-0 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-video bg-muted">
        <img src={c.thumbnail} alt={c.title} className="h-full w-full object-cover" loading="lazy" />
        <Badge className="absolute left-3 top-3" variant="secondary">Level {c.level}</Badge>
        <Badge className={`absolute right-3 top-3 ${c.isFree ? "bg-emerald-500 text-white hover:bg-emerald-500" : ""}`}>
          {c.isFree ? "FREE" : formatINR(c.price)}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="line-clamp-2 text-sm font-semibold">{c.title}</div>
        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{c.shortDescription}</p>
        <Button asChild size="sm" className="mt-3 w-full" variant={c.isFree ? "default" : "outline"}>
          <Link to="/courses/$courseId" params={{ courseId: c.id }}>View course</Link>
        </Button>
      </div>
    </Card>
  );
}