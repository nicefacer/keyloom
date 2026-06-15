import { getDemoSeller } from "@/lib/demo-user";
import { getSellerOffers } from "@/lib/queries/seller";
import { formatCurrency } from "@/lib/utils";
import { redirect } from "next/navigation";
import { OfferActions } from "@/components/dashboard/seller/offer-actions";

const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  ACCEPTED: "bg-green-100 text-green-700",
  REJECTED: "bg-red-100 text-red-700",
  COUNTERED: "bg-blue-100 text-blue-700",
  EXPIRED: "bg-gray-100 text-gray-600",
};

export default async function SellerOffers() {
  const user = await getDemoSeller();
  if (!user) redirect("/login");

  const offers = await getSellerOffers(user.id);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Offers</h1>
        <p className="text-muted-foreground">
          Review and respond to buyer proposals
        </p>
      </div>

      {offers.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium">No offers yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Offers from buyers will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {offers.map((offer) => {
            const buyerScore = offer.buyer.healthScores?.[0];
            return (
              <div
                key={offer.id}
                className="rounded-2xl border border-primary/10 bg-white p-6"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold">{offer.property.title}</h3>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[offer.status] || "bg-gray-100 text-gray-600"}`}
                      >
                        {offer.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      From: {offer.buyer.name} ({offer.buyer.email})
                    </p>
                  </div>
                  <p className="text-xl font-bold">
                    {formatCurrency(offer.downPaymentOffered + offer.monthlyPaymentOffered * offer.termYears * 12)}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-6">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Buyer Rating
                    </p>
                    <p className="font-medium">
                      {buyerScore ? (
                        <span
                          className={
                            buyerScore.score.startsWith("A")
                              ? "text-green-600"
                              : buyerScore.score === "B"
                                ? "text-yellow-600"
                                : "text-red-600"
                          }
                        >
                          {buyerScore.score}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">N/A</span>
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Income Verified
                    </p>
                    <p className="font-medium">
                      {offer.buyer.incomeVerified === "VERIFIED" ? (
                        <span className="text-green-600">Yes</span>
                      ) : (
                        <span className="text-muted-foreground">No</span>
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      ID Verified
                    </p>
                    <p className="font-medium">
                      {offer.buyer.identityVerified === "VERIFIED" ? (
                        <span className="text-green-600">Yes</span>
                      ) : (
                        <span className="text-muted-foreground">No</span>
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Down Payment
                    </p>
                    <p className="font-medium">
                      {formatCurrency(offer.downPaymentOffered)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Monthly</p>
                    <p className="font-medium">
                      {formatCurrency(offer.monthlyPaymentOffered)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Term</p>
                    <p className="font-medium">{offer.termYears} years</p>
                  </div>
                </div>

                {offer.message && (
                  <div className="mt-4 rounded-lg bg-muted/50 p-3">
                    <p className="text-sm italic text-muted-foreground">
                      &ldquo;{offer.message}&rdquo;
                    </p>
                  </div>
                )}

                {offer.status === "PENDING" && (
                  <div className="mt-4 border-t pt-4">
                    <OfferActions offerId={offer.id} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
