import { getDemoSeller } from "@/lib/demo-user";
import { getSellerProperties } from "@/lib/queries/seller";
import { formatCurrency } from "@/lib/utils";
import { redirect } from "next/navigation";

const statusColors: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700",
  DRAFT: "bg-gray-100 text-gray-600",
  UNDER_AGREEMENT: "bg-blue-100 text-blue-700",
  SOLD: "bg-purple-100 text-purple-700",
  DELISTED: "bg-red-100 text-red-700",
};

export default async function SellerProperties() {
  const user = await getDemoSeller();
  if (!user) redirect("/login");

  const properties = await getSellerProperties(user.id);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Properties</h1>
          <p className="text-muted-foreground">
            Manage your listed properties
          </p>
        </div>
        <a
          href="/dashboard/seller/properties/new"
          className="inline-flex items-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          + Add Property
        </a>
      </div>

      {properties.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium">No properties yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            List your first property to start receiving offers
          </p>
          <a
            href="/dashboard/seller/properties/new"
            className="mt-4 inline-flex items-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            + Add Property
          </a>
        </div>
      ) : (
        <div className="space-y-4">
          {properties.map((property) => (
            <div
              key={property.id}
              className="rounded-2xl border border-primary/10 bg-white p-6 transition hover:shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold">{property.title}</h3>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[property.status] || "bg-gray-100 text-gray-600"}`}
                    >
                      {property.status.replace("_", " ")}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {property.address}, {property.city}, {property.state}{" "}
                    {property.zip}
                  </p>
                </div>
                <p className="text-2xl font-bold">
                  {formatCurrency(property.price)}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-5">
                <div>
                  <p className="text-xs text-muted-foreground">Monthly</p>
                  <p className="font-medium">
                    {formatCurrency(property.monthlyPayment)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Down Payment</p>
                  <p className="font-medium">
                    {formatCurrency(property.downPayment)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Term</p>
                  <p className="font-medium">{property.termYears} years</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Type</p>
                  <p className="font-medium">
                    {property.propertyType.replace("_", " ")}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">
                    Pending Offers
                  </p>
                  <p className="font-medium text-primary">
                    {property.offers.length}
                  </p>
                </div>
              </div>

              {property.bedrooms && (
                <div className="mt-3 flex gap-4 text-sm text-muted-foreground">
                  <span>{property.bedrooms} bed</span>
                  <span>{property.bathrooms} bath</span>
                  {property.sqft && (
                    <span>{property.sqft.toLocaleString()} sqft</span>
                  )}
                  {property.yearBuilt && (
                    <span>Built {property.yearBuilt}</span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
