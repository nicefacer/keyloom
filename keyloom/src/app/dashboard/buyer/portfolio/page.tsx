import { getDemoBuyer } from "@/lib/demo-user";
import { getBuyerDashboardData } from "@/lib/queries/buyer";
import { formatCurrency } from "@/lib/utils";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ContractExplainer } from "@/components/dashboard/ai/contract-explainer";
import { SigningFlow } from "@/components/dashboard/documents/signing-flow";
import { GenerateStatement } from "@/components/dashboard/payments/generate-statement";

export default async function BuyerPortfolio() {
  const user = await getDemoBuyer();
  if (!user) redirect("/login");

  const data = await getBuyerDashboardData(user.id);
  const { portfolioProgress, stats } = data;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">My Portfolio</h1>
        <p className="text-muted-foreground">
          Track your properties and equity growth
        </p>
      </div>

      {/* Summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total Equity</p>
          <p className="mt-1 text-2xl font-bold text-primary">
            {formatCurrency(stats.equityBuilt)}
          </p>
        </div>
        <div className="rounded-xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total Property Value</p>
          <p className="mt-1 text-2xl font-bold">
            {formatCurrency(stats.totalPropertyValue)}
          </p>
        </div>
        <div className="rounded-xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">Monthly Obligations</p>
          <p className="mt-1 text-2xl font-bold">
            {formatCurrency(stats.monthlyObligations)}
          </p>
        </div>
      </div>

      {portfolioProgress.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium">No properties in portfolio</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Once you have an active agreement, your portfolio will appear here
          </p>
          <Link
            href="/dashboard/buyer/discover"
            className="mt-4 inline-flex rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Browse Properties
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {portfolioProgress.map((p) => (
            <div key={p.agreementId} className="rounded-xl border bg-card p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">
                    {p.property.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {p.property.address}, {p.property.city},{" "}
                    {p.property.state} {p.property.zip}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Seller: {p.seller.name}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-primary">
                    {p.completionPercent}%
                  </span>
                  <p className="text-xs text-muted-foreground">complete</p>
                </div>
              </div>

              <div className="mt-4 h-4 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${p.completionPercent}%` }}
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-5">
                <div>
                  <p className="text-xs text-muted-foreground">
                    Purchase Price
                  </p>
                  <p className="font-medium">
                    {formatCurrency(p.totalPrice)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Down Payment</p>
                  <p className="font-medium">
                    {formatCurrency(p.downPayment)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Paid</p>
                  <p className="font-medium text-primary">
                    {formatCurrency(p.totalPaid)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Remaining</p>
                  <p className="font-medium">
                    {formatCurrency(p.remaining)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Monthly</p>
                  <p className="font-medium">
                    {formatCurrency(p.monthlyPayment)}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <ContractExplainer
                  terms={{
                    propertyTitle: p.property.title,
                    propertyPrice: p.totalPrice,
                    downPayment: p.downPayment,
                    monthlyPayment: p.monthlyPayment,
                    termYears: Math.round(
                      (p.totalPrice - p.downPayment) / (p.monthlyPayment * 12)
                    ),
                    totalPaid: p.totalPaid,
                    remaining: p.remaining,
                    completionPercent: p.completionPercent,
                  }}
                />
                <GenerateStatement
                  agreementId={p.agreementId}
                  propertyTitle={p.property.title}
                />
              </div>

              <div className="mt-4">
                <SigningFlow agreementId={p.agreementId} />
              </div>

              {p.property.estimatedRent && (
                <div className="mt-4 rounded-lg bg-muted/50 p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Est. Rental Income
                    </span>
                    <span className="font-medium">
                      {formatCurrency(p.property.estimatedRent)}/mo
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Net Cash Flow
                    </span>
                    <span
                      className={`font-medium ${
                        p.property.estimatedRent - p.monthlyPayment >= 0
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {formatCurrency(
                        p.property.estimatedRent - p.monthlyPayment
                      )}
                      /mo
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
