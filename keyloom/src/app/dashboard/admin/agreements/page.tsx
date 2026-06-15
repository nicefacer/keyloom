import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { AgreementActions } from "@/components/dashboard/admin/agreement-actions";
import { SearchFilterBar } from "@/components/dashboard/admin/search-filter-bar";
import { Prisma } from "@prisma/client";

export default async function AdminAgreements({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const { q, status: statusFilter } = await searchParams;

  const where: Prisma.AgreementWhereInput = {};
  if (q) {
    where.OR = [
      { property: { title: { contains: q } } },
      { property: { city: { contains: q } } },
      { seller: { name: { contains: q } } },
      { buyer: { name: { contains: q } } },
    ];
  }
  if (
    statusFilter &&
    ["DRAFT", "PENDING_SIGNATURES", "ACTIVE", "COMPLETED", "DEFAULTED", "TERMINATED"].includes(statusFilter)
  ) {
    where.status = statusFilter as Prisma.EnumAgreementStatusFilter;
  }

  const agreements = await prisma.agreement.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      property: { select: { title: true, city: true, state: true } },
      seller: { select: { name: true } },
      buyer: { select: { name: true } },
      _count: { select: { payments: true } },
    },
  });

  const totalCount = await prisma.agreement.count();
  const statusCounts = await prisma.agreement.groupBy({
    by: ["status"],
    _count: true,
  });

  const statusColors: Record<string, string> = {
    DRAFT: "bg-gray-100 text-gray-700",
    PENDING_SIGNATURES: "bg-yellow-100 text-yellow-700",
    ACTIVE: "bg-green-100 text-green-700",
    COMPLETED: "bg-blue-100 text-blue-700",
    DEFAULTED: "bg-red-100 text-red-700",
    TERMINATED: "bg-red-100 text-red-700",
  };

  const allAgreements = await prisma.agreement.findMany({
    select: { monthlyPayment: true, termYears: true },
  });
  const totalValue = allAgreements.reduce(
    (sum, a) => sum + a.monthlyPayment * a.termYears * 12,
    0
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">
          Agreement Oversight
        </h1>
        <p className="text-muted-foreground">
          {totalCount} total agreements
          {(q || statusFilter) && ` · ${agreements.length} matching`}
        </p>
      </div>

      {/* Summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-primary/10 bg-white p-4">
          <p className="text-xs text-muted-foreground">Active</p>
          <p className="mt-1 text-2xl font-bold text-green-600">
            {statusCounts.find((c) => c.status === "ACTIVE")?._count || 0}
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-4">
          <p className="text-xs text-muted-foreground">Pending Signatures</p>
          <p className="mt-1 text-2xl font-bold text-yellow-600">
            {statusCounts.find((c) => c.status === "PENDING_SIGNATURES")?._count || 0}
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-4">
          <p className="text-xs text-muted-foreground">Defaulted</p>
          <p className="mt-1 text-2xl font-bold text-red-600">
            {statusCounts.find((c) => c.status === "DEFAULTED")?._count || 0}
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-4">
          <p className="text-xs text-muted-foreground">Total Contract Value</p>
          <p className="mt-1 text-2xl font-bold">
            {formatCurrency(totalValue)}
          </p>
        </div>
      </div>

      <SearchFilterBar
        placeholder="Search by property, seller, or buyer..."
        filterKey="status"
        filterLabel="Status"
        filterOptions={[
          { label: "Active", value: "ACTIVE" },
          { label: "Pending Signatures", value: "PENDING_SIGNATURES" },
          { label: "Draft", value: "DRAFT" },
          { label: "Completed", value: "COMPLETED" },
          { label: "Defaulted", value: "DEFAULTED" },
          { label: "Terminated", value: "TERMINATED" },
        ]}
      />

      {agreements.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium text-muted-foreground">
            {q || statusFilter ? "No agreements match your search" : "No agreements yet"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {q || statusFilter
              ? "Try adjusting your search or filters."
              : "Agreements will appear here once buyers and sellers finalize deals."}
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
                Seller
              </th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                Buyer
              </th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                Monthly
              </th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                Term
              </th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                Status
              </th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                Payments
              </th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                Created
              </th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-primary/5">
            {agreements.map((agreement) => (
              <tr key={agreement.id} className="hover:bg-muted/30">
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium">
                      {agreement.property.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {agreement.property.city}, {agreement.property.state}
                    </p>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {agreement.seller.name}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {agreement.buyer.name}
                </td>
                <td className="px-4 py-3 text-right font-medium">
                  {formatCurrency(agreement.monthlyPayment)}
                </td>
                <td className="px-4 py-3 text-center text-muted-foreground">
                  {agreement.termYears}yr
                </td>
                <td className="px-4 py-3 text-center">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[agreement.status] || "bg-gray-100 text-gray-600"}`}
                  >
                    {agreement.status.replace("_", " ")}
                  </span>
                </td>
                <td className="px-4 py-3 text-center text-muted-foreground">
                  {agreement._count.payments}
                </td>
                <td className="px-4 py-3 text-right text-muted-foreground">
                  {new Date(agreement.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-right">
                  <AgreementActions
                    agreementId={agreement.id}
                    status={agreement.status}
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
