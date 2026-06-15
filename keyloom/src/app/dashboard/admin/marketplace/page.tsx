import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { MarketplaceAdminActions } from "@/components/dashboard/admin/marketplace-admin-actions";

export default async function AdminMarketplace() {
  const listings = await prisma.marketplaceListing.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      seller: { select: { name: true, email: true } },
      _count: { select: { offers: true } },
    },
  });

  const totalVolume = listings.filter((l) => l.status === "ACTIVE").reduce((s, l) => s + l.askingPrice, 0);
  const activeCount = listings.filter((l) => l.status === "ACTIVE").length;
  const soldCount = listings.filter((l) => l.status === "SOLD").length;
  const totalOffers = listings.reduce((s, l) => s + l._count.offers, 0);

  const statusColors: Record<string, string> = {
    ACTIVE: "bg-green-100 text-green-700",
    PENDING: "bg-yellow-100 text-yellow-700",
    SOLD: "bg-blue-100 text-blue-700",
    CANCELLED: "bg-red-100 text-red-700",
  };

  const typeLabels: Record<string, string> = {
    NOTE_SALE: "Note Sale",
    INCOME_STREAM: "Income Stream",
    PARTIAL_NOTE: "Partial Note",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Marketplace Oversight</h1>
        <p className="text-sm text-muted-foreground">Monitor and moderate marketplace listings</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-primary">{formatCurrency(totalVolume)}</p>
          <p className="text-xs text-muted-foreground">Active Volume</p>
        </div>
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-green-600">{activeCount}</p>
          <p className="text-xs text-muted-foreground">Active Listings</p>
        </div>
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-blue-600">{soldCount}</p>
          <p className="text-xs text-muted-foreground">Sold</p>
        </div>
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-purple-600">{totalOffers}</p>
          <p className="text-xs text-muted-foreground">Total Offers</p>
        </div>
      </div>

      <div className="rounded-2xl border-2 border-primary/10 bg-white shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Listing</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Seller</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">Type</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Price</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">Yield</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">Offers</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">Views</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">Status</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">Featured</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {listings.map((l) => (
              <tr key={l.id} className="hover:bg-gray-50/50">
                <td className="px-4 py-3">
                  <p className="font-medium text-sm">{l.title}</p>
                  <p className="text-xs text-muted-foreground">{l.propertyCity}, {l.propertyState}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm">{l.seller.name}</p>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="text-xs font-medium">{typeLabels[l.listingType]}</span>
                </td>
                <td className="px-4 py-3 text-right font-semibold">{formatCurrency(l.askingPrice)}</td>
                <td className="px-4 py-3 text-center text-emerald-600 font-medium">{l.yieldPercent.toFixed(1)}%</td>
                <td className="px-4 py-3 text-center">{l._count.offers}</td>
                <td className="px-4 py-3 text-center text-muted-foreground">{l.views}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusColors[l.status]}`}>
                    {l.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  {l.featuredUntil && new Date(l.featuredUntil) > new Date() ? (
                    <span className="text-xs text-amber-600 font-medium">
                      Until {l.featuredUntil.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <MarketplaceAdminActions listingId={l.id} status={l.status} />
                </td>
              </tr>
            ))}
            {listings.length === 0 && (
              <tr>
                <td colSpan={10} className="px-4 py-12 text-center text-muted-foreground">
                  No marketplace listings found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
