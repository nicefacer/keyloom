import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { PaymentActions } from "@/components/dashboard/admin/payment-actions";
import { SearchFilterBar } from "@/components/dashboard/admin/search-filter-bar";
import { Prisma } from "@prisma/client";

export default async function AdminPayments({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const { q, status: statusFilter } = await searchParams;

  const where: Prisma.PaymentWhereInput = {};
  if (q) {
    where.OR = [
      { agreement: { property: { title: { contains: q } } } },
      { seller: { name: { contains: q } } },
      { buyer: { name: { contains: q } } },
    ];
  }
  if (
    statusFilter &&
    ["SCHEDULED", "PENDING", "PAID", "LATE", "MISSED", "REFUNDED"].includes(statusFilter)
  ) {
    where.status = statusFilter as Prisma.EnumPaymentStatusFilter;
  }

  const [payments, stats, totalCount] = await Promise.all([
    prisma.payment.findMany({
      where,
      orderBy: { dueDate: "desc" },
      take: 100,
      include: {
        agreement: {
          select: {
            property: { select: { title: true } },
          },
        },
        seller: { select: { name: true } },
        buyer: { select: { name: true } },
      },
    }),
    prisma.payment.groupBy({
      by: ["status"],
      _count: true,
      _sum: { amount: true },
    }),
    prisma.payment.count(),
  ]);

  const statusColors: Record<string, string> = {
    SCHEDULED: "bg-gray-100 text-gray-700",
    PENDING: "bg-yellow-100 text-yellow-700",
    PAID: "bg-green-100 text-green-700",
    LATE: "bg-orange-100 text-orange-700",
    MISSED: "bg-red-100 text-red-700",
    REFUNDED: "bg-purple-100 text-purple-700",
  };

  const totalCollected =
    stats.find((s) => s.status === "PAID")?._sum.amount || 0;
  const totalPending =
    (stats.find((s) => s.status === "SCHEDULED")?._sum.amount || 0) +
    (stats.find((s) => s.status === "PENDING")?._sum.amount || 0);
  const totalLate =
    (stats.find((s) => s.status === "LATE")?._sum.amount || 0) +
    (stats.find((s) => s.status === "MISSED")?._sum.amount || 0);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">
          Payment Monitoring
        </h1>
        <p className="text-muted-foreground">
          {totalCount} payments tracked
          {(q || statusFilter) && ` · ${payments.length} matching`}
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-primary/10 bg-white p-4">
          <p className="text-xs text-muted-foreground">Collected</p>
          <p className="mt-1 text-2xl font-bold text-green-600">
            {formatCurrency(totalCollected)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {stats.find((s) => s.status === "PAID")?._count || 0} payments
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-4">
          <p className="text-xs text-muted-foreground">Upcoming</p>
          <p className="mt-1 text-2xl font-bold">
            {formatCurrency(totalPending)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {(stats.find((s) => s.status === "SCHEDULED")?._count || 0) +
              (stats.find((s) => s.status === "PENDING")?._count || 0)}{" "}
            payments
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-4">
          <p className="text-xs text-muted-foreground">Late / Missed</p>
          <p className="mt-1 text-2xl font-bold text-red-600">
            {formatCurrency(totalLate)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {(stats.find((s) => s.status === "LATE")?._count || 0) +
              (stats.find((s) => s.status === "MISSED")?._count || 0)}{" "}
            payments
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-4">
          <p className="text-xs text-muted-foreground">Platform Revenue (2.5%)</p>
          <p className="mt-1 text-2xl font-bold text-primary">
            {formatCurrency(Math.round(totalCollected * 0.025))}
          </p>
        </div>
      </div>

      <SearchFilterBar
        placeholder="Search by property, buyer, or seller..."
        filterKey="status"
        filterLabel="Status"
        filterOptions={[
          { label: "Paid", value: "PAID" },
          { label: "Scheduled", value: "SCHEDULED" },
          { label: "Pending", value: "PENDING" },
          { label: "Late", value: "LATE" },
          { label: "Missed", value: "MISSED" },
          { label: "Refunded", value: "REFUNDED" },
        ]}
      />

      {payments.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium text-muted-foreground">
            {q || statusFilter ? "No payments match your search" : "No payments yet"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {q || statusFilter
              ? "Try adjusting your search or filters."
              : "Payments will appear here once agreements are active."}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-gradient-to-r from-primary/5 to-emerald-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Property
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Buyer
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Seller
                </th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                  Amount
                </th>
                <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                  Status
                </th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                  Due Date
                </th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                  Paid Date
                </th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {payments.map((payment) => (
                <tr key={payment.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium">
                    {payment.agreement.property.title}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {payment.buyer.name}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {payment.seller.name}
                  </td>
                  <td className="px-4 py-3 text-right font-medium">
                    {formatCurrency(payment.amount)}
                    {payment.lateFee > 0 && (
                      <span className="ml-1 text-xs text-red-500">
                        +{formatCurrency(payment.lateFee)}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[payment.status] || "bg-gray-100 text-gray-600"}`}
                    >
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-muted-foreground">
                    {new Date(payment.dueDate).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-right text-muted-foreground">
                    {payment.paidDate
                      ? new Date(payment.paidDate).toLocaleDateString()
                      : "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <PaymentActions
                      paymentId={payment.id}
                      status={payment.status}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
