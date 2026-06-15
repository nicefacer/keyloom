import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { PropertyActions } from "@/components/dashboard/admin/property-actions";
import { SearchFilterBar } from "@/components/dashboard/admin/search-filter-bar";
import { Prisma } from "@prisma/client";

export default async function AdminProperties({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const { q, status: statusFilter } = await searchParams;

  const where: Prisma.PropertyWhereInput = {};
  if (q) {
    where.OR = [
      { title: { contains: q } },
      { city: { contains: q } },
      { state: { contains: q } },
      { seller: { name: { contains: q } } },
    ];
  }
  if (
    statusFilter &&
    ["DRAFT", "ACTIVE", "UNDER_AGREEMENT", "SOLD", "DELISTED"].includes(statusFilter)
  ) {
    where.status = statusFilter as Prisma.EnumPropertyStatusFilter;
  }

  const properties = await prisma.property.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      seller: { select: { name: true, email: true } },
      _count: { select: { offers: true, agreements: true } },
    },
  });

  const totalCount = await prisma.property.count();
  const statusCounts = await prisma.property.groupBy({
    by: ["status"],
    _count: true,
  });

  const statusColors: Record<string, string> = {
    DRAFT: "bg-gray-100 text-gray-700",
    ACTIVE: "bg-green-100 text-green-700",
    UNDER_AGREEMENT: "bg-blue-100 text-blue-700",
    SOLD: "bg-purple-100 text-purple-700",
    DELISTED: "bg-red-100 text-red-700",
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">
          Property Moderation
        </h1>
        <p className="text-muted-foreground">
          {totalCount} total listings
          {(q || statusFilter) && ` · ${properties.length} matching`}
        </p>
      </div>

      {/* Summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        {["ACTIVE", "UNDER_AGREEMENT", "DRAFT", "DELISTED"].map((s) => {
          const count = statusCounts.find((c) => c.status === s)?._count || 0;
          return (
            <div key={s} className="rounded-2xl border border-primary/10 bg-white p-4">
              <p className="text-xs text-muted-foreground">
                {s.replace("_", " ")}
              </p>
              <p className="mt-1 text-2xl font-bold">{count}</p>
            </div>
          );
        })}
      </div>

      <SearchFilterBar
        placeholder="Search by title, city, state, or seller..."
        filterKey="status"
        filterLabel="Status"
        filterOptions={[
          { label: "Active", value: "ACTIVE" },
          { label: "Draft", value: "DRAFT" },
          { label: "Under Agreement", value: "UNDER_AGREEMENT" },
          { label: "Delisted", value: "DELISTED" },
          { label: "Sold", value: "SOLD" },
        ]}
      />

      {properties.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium text-muted-foreground">
            {q || statusFilter ? "No properties match your search" : "No properties yet"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {q || statusFilter
              ? "Try adjusting your search or filters."
              : "Properties will appear here once sellers create listings."}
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
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                Price
              </th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                Monthly
              </th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                Status
              </th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                Offers
              </th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                Listed
              </th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-primary/5">
            {properties.map((property) => (
              <tr key={property.id} className="hover:bg-muted/30">
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium">{property.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {property.city}, {property.state}
                    </p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <p className="text-muted-foreground">
                    {property.seller.name}
                  </p>
                </td>
                <td className="px-4 py-3 text-right font-medium">
                  {formatCurrency(property.price)}
                </td>
                <td className="px-4 py-3 text-right text-muted-foreground">
                  {formatCurrency(property.monthlyPayment)}
                </td>
                <td className="px-4 py-3 text-center">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[property.status] || "bg-gray-100 text-gray-600"}`}
                  >
                    {property.status.replace("_", " ")}
                  </span>
                </td>
                <td className="px-4 py-3 text-center text-muted-foreground">
                  {property._count.offers}
                </td>
                <td className="px-4 py-3 text-right text-muted-foreground">
                  {new Date(property.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-right">
                  <PropertyActions
                    propertyId={property.id}
                    status={property.status}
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
