import { Link } from "@tanstack/react-router";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { formatINR, mockCourses } from "@/lib/admin-mock";

export function BuyTile({ c, pending }: { c: typeof mockCourses[number]; pending: boolean }) {
  return (
    <Card className="flex flex-col overflow-hidden p-0 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-video bg-muted">
        <img src={c.thumbnail} alt={c.title} className="h-full w-full object-cover" loading="lazy" />
        <Badge className="absolute left-3 top-3" variant="secondary">Level {c.level}</Badge>
        <Badge className="absolute right-3 top-3">{formatINR(c.price)}</Badge>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="line-clamp-2 text-sm font-semibold">{c.title}</div>
        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{c.shortDescription}</p>
        <div className="mt-1 text-[11px] text-muted-foreground">
          {c.accessDays ?? 90} days access · by {c.instructor}
        </div>
        <div className="mt-3 flex gap-2">
          <Button asChild size="sm" variant="outline" className="flex-1">
            <Link to="/courses/$courseId" params={{ courseId: c.id }}>Details</Link>
          </Button>
          {pending ? (
            <Button size="sm" className="flex-1" disabled>Pending</Button>
          ) : (
            <Button asChild size="sm" className="flex-1">
              <Link to="/checkout" search={{ courseId: c.id }}>Request to buy</Link>
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}