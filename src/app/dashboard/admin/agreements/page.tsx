import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";

export default async function AdminAgreements() {
  const agreements = await prisma.agreement.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      property: { select: { title: true, city: true, state: true } },
      seller: { select: { name: true } },
      buyer: { select: { name: true } },
      _count: { select: { payments: true } },
    },
  });

  const statusColors: Record<string, string> = {
    DRAFT: "bg-gray-100 text-gray-700",
    PENDING_SIGNATURES: "bg-yellow-100 text-yellow-700",
    ACTIVE: "bg-green-100 text-green-700",
    COMPLETED: "bg-blue-100 text-blue-700",
    DEFAULTED: "bg-red-100 text-red-700",
    TERMINATED: "bg-red-100 text-red-700",
  };

  const totalValue = agreements.reduce(
    (sum, a) => sum + a.property.title.length * 0 + a.monthlyPayment * a.termYears * 12,
    0
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">
          Agreement Oversight
        </h1>
        <p className="text-muted-foreground">
          {agreements.length} total agreements
        </p>
      </div>

      {/* Summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">Active</p>
          <p className="mt-1 text-2xl font-bold text-green-600">
            {agreements.filter((a) => a.status === "ACTIVE").length}
          </p>
        </div>
        <div className="rounded-xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">Pending Signatures</p>
          <p className="mt-1 text-2xl font-bold text-yellow-600">
            {agreements.filter((a) => a.status === "PENDING_SIGNATURES").length}
          </p>
        </div>
        <div className="rounded-xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">Defaulted</p>
          <p className="mt-1 text-2xl font-bold text-red-600">
            {agreements.filter((a) => a.status === "DEFAULTED").length}
          </p>
        </div>
        <div className="rounded-xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">Total Contract Value</p>
          <p className="mt-1 text-2xl font-bold">
            {formatCurrency(totalValue)}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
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
            </tr>
          </thead>
          <tbody className="divide-y">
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
