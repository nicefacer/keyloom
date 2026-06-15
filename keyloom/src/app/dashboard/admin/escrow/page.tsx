import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { EscrowActions } from "@/components/dashboard/admin/escrow-actions";

export default async function AdminEscrow() {
  const agreements = await prisma.agreement.findMany({
    where: { escrowAmount: { not: null } },
    orderBy: { createdAt: "desc" },
    include: {
      property: { select: { title: true, address: true, city: true, state: true } },
      seller: { select: { name: true, email: true } },
      buyer: { select: { name: true, email: true } },
    },
  });

  const totalEscrow = agreements.reduce((s, a) => s + (a.escrowAmount || 0), 0);
  const heldCount = agreements.filter((a) => a.escrowStatus === "HELD").length;
  const releasedCount = agreements.filter((a) => a.escrowStatus === "RELEASED").length;
  const refundedCount = agreements.filter((a) => a.escrowStatus === "REFUNDED").length;

  const statusColors: Record<string, string> = {
    HELD: "bg-yellow-100 text-yellow-700",
    RELEASED: "bg-green-100 text-green-700",
    REFUNDED: "bg-blue-100 text-blue-700",
  };

  const agreementStatusColors: Record<string, string> = {
    DRAFT: "bg-gray-100 text-gray-600",
    PENDING_SIGNATURES: "bg-yellow-100 text-yellow-700",
    ACTIVE: "bg-green-100 text-green-700",
    COMPLETED: "bg-blue-100 text-blue-700",
    DEFAULTED: "bg-red-100 text-red-700",
    TERMINATED: "bg-red-100 text-red-700",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Escrow Management</h1>
        <p className="text-sm text-muted-foreground">Monitor and manage escrow funds across agreements</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-primary">{formatCurrency(totalEscrow)}</p>
          <p className="text-xs text-muted-foreground">Total Escrow</p>
        </div>
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-yellow-600">{heldCount}</p>
          <p className="text-xs text-muted-foreground">Held</p>
        </div>
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-green-600">{releasedCount}</p>
          <p className="text-xs text-muted-foreground">Released</p>
        </div>
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-blue-600">{refundedCount}</p>
          <p className="text-xs text-muted-foreground">Refunded</p>
        </div>
      </div>

      <div className="rounded-2xl border-2 border-primary/10 bg-white shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Property</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Seller</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Buyer</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">Agreement</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Escrow Amount</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">Escrow Status</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {agreements.map((a) => (
              <tr key={a.id} className="hover:bg-gray-50/50">
                <td className="px-4 py-3">
                  <p className="font-medium">{a.property.title}</p>
                  <p className="text-xs text-muted-foreground">{a.property.city}, {a.property.state}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium">{a.seller.name}</p>
                  <p className="text-xs text-muted-foreground">{a.seller.email}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium">{a.buyer.name}</p>
                  <p className="text-xs text-muted-foreground">{a.buyer.email}</p>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${agreementStatusColors[a.status] || "bg-gray-100"}`}>
                    {a.status.replace("_", " ")}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-semibold">
                  {formatCurrency(a.escrowAmount || 0)}
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusColors[a.escrowStatus || ""] || "bg-gray-100 text-gray-600"}`}>
                    {a.escrowStatus || "N/A"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <EscrowActions agreementId={a.id} currentStatus={a.escrowStatus || ""} />
                </td>
              </tr>
            ))}
            {agreements.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                  No agreements with escrow found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
