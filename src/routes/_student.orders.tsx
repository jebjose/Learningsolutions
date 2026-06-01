import { useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Receipt } from "lucide-react";
import { toast } from "sonner";
import { useStudentAuth } from "@/lib/student-auth";
import { usePaymentStore, type PaymentStatus } from "@/lib/payment-store";
import { formatINR } from "@/lib/admin-mock";

export const Route = createFileRoute("/_student/orders")({
  head: () => ({ meta: [{ title: "Order History — Ophthalmic Academy" }] }),
  component: OrdersPage,
});

const STATUS_COLOR: Record<PaymentStatus, string> = {
  Pending: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  Approved: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  Rejected: "bg-red-500/15 text-red-700 dark:text-red-300",
  Expired: "bg-muted text-muted-foreground",
};

function OrdersPage() {
  const user = useStudentAuth((s) => s.user)!;
  const allRequests = usePaymentStore((s) => s.requests);
  const requests = useMemo(
    () => allRequests.filter((r) => r.studentId === user.id),
    [allRequests, user.id],
  );
  const invoices = useMemo(
    () => requests.filter((r) => r.status === "Approved"),
    [requests],
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight md:text-2xl">Order History</h2>
        <p className="text-sm text-muted-foreground">Review your payments and download invoices.</p>
      </div>

      <Tabs defaultValue="payments" className="space-y-4">
        <TabsList>
          <TabsTrigger value="payments">Payment History ({requests.length})</TabsTrigger>
          <TabsTrigger value="invoices">Invoices ({invoices.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="payments">
          {requests.length === 0 ? (
            <EmptyState text="No payment requests yet." />
          ) : (
            <Card className="overflow-hidden p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead>Reference</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requests.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="whitespace-nowrap text-sm">
                        {new Date(r.submittedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                      </TableCell>
                      <TableCell className="max-w-[260px] truncate text-sm font-medium">{r.courseTitle}</TableCell>
                      <TableCell className="font-mono text-xs">{r.reference}</TableCell>
                      <TableCell className="text-right text-sm tabular-nums">{formatINR(r.amount)}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={STATUS_COLOR[r.status]}>{r.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="invoices">
          {invoices.length === 0 ? (
            <EmptyState text="No invoices available yet." />
          ) : (
            <Card className="overflow-hidden p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice #</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-mono text-xs">INV-{r.id.slice(-6).toUpperCase()}</TableCell>
                      <TableCell className="whitespace-nowrap text-sm">
                        {new Date(r.submittedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                      </TableCell>
                      <TableCell className="max-w-[260px] truncate text-sm font-medium">{r.courseTitle}</TableCell>
                      <TableCell className="text-right text-sm tabular-nums">{formatINR(r.amount)}</TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="outline" onClick={() => toast.success("Invoice downloaded")}>
                          <Download className="mr-1.5 h-3.5 w-3.5" /> Download
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <Card className="flex flex-col items-center gap-3 p-10 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-full bg-muted">
        <Receipt className="h-5 w-5 text-muted-foreground" />
      </div>
      <p className="text-sm text-muted-foreground">{text}</p>
    </Card>
  );
}