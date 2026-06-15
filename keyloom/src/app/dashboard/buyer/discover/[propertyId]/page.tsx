import { getPropertyDetail } from "@/lib/queries/buyer";
import { getDemoBuyer } from "@/lib/demo-user";
import { formatCurrency } from "@/lib/utils";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { MakeOfferForm } from "@/components/dashboard/buyer/make-offer-form";
import { NegotiationAssistant } from "@/components/dashboard/ai/negotiation-assistant";

export default async function PropertyDetail({
  params,
}: {
  params: Promise<{ propertyId: string }>;
}) {
  const { propertyId } = await params;
  const user = await getDemoBuyer();
  if (!user) redirect("/login");

  const property = await getPropertyDetail(propertyId);
  if (!property) notFound();

  const monthlyROI =
    property.estimatedRent && property.monthlyPayment
      ? property.estimatedRent - property.monthlyPayment
      : null;

  const annualExpenses =
    (property.propertyTax || 0) +
    (property.insurance || 0) +
    (property.maintenanceEst || 0);

  return (
    <div>
      <Link
        href="/dashboard/buyer/discover"
        className="mb-4 inline-flex text-sm text-muted-foreground hover:text-foreground"
      >
        &larr; Back to listings
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="rounded-2xl border border-primary/10 bg-white p-6">
            <div className="flex h-48 items-center justify-center rounded-lg bg-muted text-6xl">
              {property.propertyType === "CONDO"
                ? "\u{1F3E2}"
                : property.propertyType === "TOWNHOUSE"
                  ? "\u{1F3D8}"
                  : "\u{1F3E1}"}
            </div>
            <h1 className="mt-4 text-2xl font-bold">{property.title}</h1>
            <p className="mt-1 text-muted-foreground">
              {property.address}, {property.city}, {property.state}{" "}
              {property.zip}
            </p>
            <p className="mt-3 text-3xl font-bold text-primary">
              {formatCurrency(property.price)}
            </p>
            {property.description && (
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {property.description}
              </p>
            )}
          </div>

          {/* Property Details */}
          {property.bedrooms && (
            <div className="rounded-2xl border border-primary/10 bg-white p-6">
              <h2 className="mb-4 text-lg font-semibold">Property Details</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <p className="text-xs text-muted-foreground">Bedrooms</p>
                  <p className="text-lg font-medium">{property.bedrooms}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Bathrooms</p>
                  <p className="text-lg font-medium">{property.bathrooms}</p>
                </div>
                {property.sqft && (
                  <div>
                    <p className="text-xs text-muted-foreground">Sq Ft</p>
                    <p className="text-lg font-medium">
                      {property.sqft.toLocaleString()}
                    </p>
                  </div>
                )}
                {property.yearBuilt && (
                  <div>
                    <p className="text-xs text-muted-foreground">Year Built</p>
                    <p className="text-lg font-medium">{property.yearBuilt}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Financial Analysis */}
          <div className="rounded-2xl border border-primary/10 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold">Financial Analysis</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-3">
                <div className="flex justify-between border-b pb-2">
                  <span className="text-sm text-muted-foreground">
                    Purchase Price
                  </span>
                  <span className="font-medium">
                    {formatCurrency(property.price)}
                  </span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-sm text-muted-foreground">
                    Down Payment
                  </span>
                  <span className="font-medium">
                    {formatCurrency(property.downPayment)}
                  </span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-sm text-muted-foreground">
                    Monthly Payment
                  </span>
                  <span className="font-medium">
                    {formatCurrency(property.monthlyPayment)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Term</span>
                  <span className="font-medium">
                    {property.termYears} years
                  </span>
                </div>
              </div>
              <div className="space-y-3">
                {property.estimatedRent && (
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-sm text-muted-foreground">
                      Est. Rental Income
                    </span>
                    <span className="font-medium">
                      {formatCurrency(property.estimatedRent)}/mo
                    </span>
                  </div>
                )}
                {monthlyROI !== null && (
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-sm text-muted-foreground">
                      Monthly Cash Flow
                    </span>
                    <span
                      className={`font-medium ${monthlyROI >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {formatCurrency(monthlyROI)}/mo
                    </span>
                  </div>
                )}
                {property.propertyTax && (
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-sm text-muted-foreground">
                      Property Tax
                    </span>
                    <span className="font-medium">
                      {formatCurrency(property.propertyTax)}/yr
                    </span>
                  </div>
                )}
                {annualExpenses > 0 && (
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Annual Expenses
                    </span>
                    <span className="font-medium">
                      {formatCurrency(annualExpenses)}/yr
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Seller Info */}
          <div className="rounded-2xl border border-primary/10 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold">Seller</h2>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-lg font-medium">
                {property.seller.name?.charAt(0)}
              </div>
              <div>
                <p className="font-medium">{property.seller.name}</p>
                <div className="flex gap-3 text-sm text-muted-foreground">
                  {property.seller.identityVerified === "VERIFIED" && (
                    <span className="text-green-600">ID Verified</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Make Offer */}
        <div className="space-y-4">
          <div className="sticky top-4 space-y-4">
            <div className="rounded-2xl border border-primary/10 bg-white p-6">
              <h2 className="mb-4 text-lg font-semibold">Make an Offer</h2>
              <MakeOfferForm
                propertyId={property.id}
                buyerId={user.id}
                askingPrice={property.price}
                suggestedDown={property.downPayment}
                suggestedMonthly={property.monthlyPayment}
                suggestedTerm={property.termYears}
              />
            </div>
            <NegotiationAssistant
              propertyPrice={property.price}
              askingMonthly={property.monthlyPayment}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
