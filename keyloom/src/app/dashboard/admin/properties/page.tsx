import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";

export default async function AdminProperties() {
  const properties = await prisma.property.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      seller: { select: { name: true, email: true } },
      _count: { select: { offers: true, agreements: true } },
    },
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
          {properties.length} total listings
        </p>
      </div>

      {/* Summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        {["ACTIVE", "UNDER_AGREEMENT", "DRAFT", "DELISTED"].map((status) => {
          const count = properties.filter((p) => p.status === status).length;
          return (
            <div key={status} className="rounded-xl border bg-card p-4">
              <p className="text-xs text-muted-foreground">
                {status.replace("_", " ")}
              </p>
              <p className="mt-1 text-2xl font-bold">{count}</p>
            </div>
          );
        })}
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
            </tr>
          </thead>
          <tbody className="divide-y">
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
