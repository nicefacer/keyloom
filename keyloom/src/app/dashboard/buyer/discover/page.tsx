import { getDiscoverProperties } from "@/lib/queries/buyer";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

export default async function BuyerDiscover() {
  const properties = await getDiscoverProperties();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">
          Discover Properties
        </h1>
        <p className="text-muted-foreground">
          Find seller-financed homes that match your budget
        </p>
      </div>

      {/* Search Filters */}
      <div className="mb-6 grid gap-3 rounded-2xl border border-primary/10 bg-white p-4 sm:grid-cols-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            State
          </label>
          <select className="w-full rounded-lg border bg-background px-3 py-2 text-sm">
            <option value="">All States</option>
            <option value="TX">Texas</option>
            <option value="FL">Florida</option>
            <option value="AZ">Arizona</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Max Price
          </label>
          <select className="w-full rounded-lg border bg-background px-3 py-2 text-sm">
            <option value="">Any Price</option>
            <option value="150000">Up to $150,000</option>
            <option value="250000">Up to $250,000</option>
            <option value="500000">Up to $500,000</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Max Monthly
          </label>
          <select className="w-full rounded-lg border bg-background px-3 py-2 text-sm">
            <option value="">Any Amount</option>
            <option value="1000">Up to $1,000</option>
            <option value="1500">Up to $1,500</option>
            <option value="2000">Up to $2,000</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Property Type
          </label>
          <select className="w-full rounded-lg border bg-background px-3 py-2 text-sm">
            <option value="">All Types</option>
            <option value="SINGLE_FAMILY">Single Family</option>
            <option value="MULTI_FAMILY">Multi Family</option>
            <option value="CONDO">Condo</option>
            <option value="TOWNHOUSE">Townhouse</option>
          </select>
        </div>
      </div>

      {/* Property Grid */}
      {properties.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium">No listings match your filters</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try adjusting your search criteria
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <Link
              key={property.id}
              href={`/dashboard/buyer/discover/${property.id}`}
              className="group rounded-xl border bg-card transition hover:border-primary/50 hover:shadow-sm"
            >
              <div className="flex h-40 items-center justify-center rounded-t-xl bg-muted text-4xl">
                {property.propertyType === "CONDO"
                  ? "\u{1F3E2}"
                  : property.propertyType === "TOWNHOUSE"
                    ? "\u{1F3D8}"
                    : "\u{1F3E1}"}
              </div>
              <div className="p-5">
                <h3 className="font-semibold group-hover:text-primary">
                  {property.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {property.city}, {property.state}
                </p>
                <p className="mt-3 text-2xl font-bold">
                  {formatCurrency(property.price)}
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                  <div className="rounded-md bg-muted px-2 py-1.5 text-center">
                    <p className="text-muted-foreground">Monthly</p>
                    <p className="font-medium">
                      {formatCurrency(property.monthlyPayment)}
                    </p>
                  </div>
                  <div className="rounded-md bg-muted px-2 py-1.5 text-center">
                    <p className="text-muted-foreground">Down</p>
                    <p className="font-medium">
                      {formatCurrency(property.downPayment)}
                    </p>
                  </div>
                  <div className="rounded-md bg-muted px-2 py-1.5 text-center">
                    <p className="text-muted-foreground">Term</p>
                    <p className="font-medium">{property.termYears}yr</p>
                  </div>
                </div>
                {property.bedrooms && (
                  <div className="mt-3 flex gap-3 text-xs text-muted-foreground">
                    <span>{property.bedrooms} bed</span>
                    <span>{property.bathrooms} bath</span>
                    {property.sqft && (
                      <span>{property.sqft.toLocaleString()} sqft</span>
                    )}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
