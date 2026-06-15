import Link from "next/link";

export default function SellerFinancingGuide() {
  return (
    <>
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/50 to-white" />
        <div className="absolute -top-24 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-24 left-0 -z-10 h-[300px] w-[300px] rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              Educational Resource
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              The Complete Guide to{" "}
              <span className="gradient-text">Seller Financing</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Everything you need to know about selling your property on your
              terms — with monthly payments instead of a lump sum.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-16">
            {/* What is Seller Financing */}
            <div>
              <h2 className="text-2xl font-bold">
                What Is <span className="gradient-text">Seller Financing</span>?
              </h2>
              <div className="mt-4 space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  Seller financing (also called owner financing) is a real estate
                  arrangement where the homeowner acts as the lender. Instead of the
                  buyer getting a mortgage from a bank, they make monthly payments
                  directly to the seller over an agreed period.
                </p>
                <p>
                  The seller retains the title (or transfers it into a land contract
                  arrangement) until the buyer completes all payments. This structure
                  has been used for decades and is perfectly legal in all 50 states,
                  though specific regulations vary by jurisdiction.
                </p>
                <p>
                  Seller financing typically involves a promissory note (the buyer&apos;s
                  promise to pay) and either a deed of trust or a land contract that
                  secures the seller&apos;s interest in the property until paid in full.
                </p>
              </div>
            </div>

            {/* How it differs */}
            <div>
              <h2 className="text-2xl font-bold">
                Seller Financing vs. <span className="gradient-text">Traditional Sale</span>
              </h2>
              <div className="mt-6 overflow-hidden rounded-2xl border border-primary/10">
                <table className="w-full text-sm">
                  <thead className="bg-gradient-to-r from-emerald-50/80 to-white">
                    <tr>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Factor</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Traditional Sale</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Seller Financing</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {[
                      ["Payment", "Lump sum at closing", "Monthly over agreed term"],
                      ["Buyer qualification", "Bank underwriting required", "Seller decides criteria"],
                      ["Closing timeline", "30-60 days typical", "Can close in days"],
                      ["Agent fees", "5-6% commission", "None (platform fee only)"],
                      ["Tax treatment", "Full capital gains at sale", "Spread over installment term"],
                      ["Income stream", "One-time", "Monthly retirement income"],
                      ["Buyer pool", "Bank-qualified only", "Broader — includes self-employed, credit-builders"],
                    ].map(([factor, trad, seller]) => (
                      <tr key={factor}>
                        <td className="px-4 py-3 font-medium">{factor}</td>
                        <td className="px-4 py-3 text-muted-foreground">{trad}</td>
                        <td className="px-4 py-3 text-primary">{seller}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Key Terms */}
            <div>
              <h2 className="text-2xl font-bold">
                Key <span className="gradient-text">Terms</span> to Know
              </h2>
              <div className="mt-6 space-y-4">
                {[
                  {
                    term: "Promissory Note",
                    def: "A legal document where the buyer promises to pay the seller a specific amount over a defined period. It outlines the principal, interest rate (if any), payment schedule, and consequences of default.",
                  },
                  {
                    term: "Land Contract (Contract for Deed)",
                    def: "An agreement where the seller retains the deed until the buyer completes all payments. The buyer gets possession and equitable interest immediately, but legal title transfers only upon full payment.",
                  },
                  {
                    term: "Down Payment",
                    def: "An upfront payment from the buyer that demonstrates commitment and reduces the seller's risk. Typically 5-20% of the purchase price, but negotiable between parties.",
                  },
                  {
                    term: "Installment Sale (IRS)",
                    def: "A sale where at least one payment is received after the tax year of the sale. This allows the seller to spread capital gains recognition over the payment period, potentially reducing total tax liability.",
                  },
                  {
                    term: "Grace Period",
                    def: "A window after the payment due date (typically 10-15 days) during which the buyer can make payment without triggering late fees or default proceedings.",
                  },
                  {
                    term: "Default & Remedies",
                    def: "If a buyer fails to make payments beyond the grace period, the seller can initiate default proceedings. Remedies vary by state but typically include cure periods, mediation, and ultimately contract termination with retention of payments made.",
                  },
                ].map((item) => (
                  <div key={item.term} className="rounded-2xl border border-primary/10 bg-white p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                    <h3 className="font-semibold">{item.term}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{item.def}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Risks & Protections */}
            <div>
              <h2 className="text-2xl font-bold">
                Risks & How Keyloom <span className="gradient-text">Protects You</span>
              </h2>
              <div className="mt-6 space-y-4">
                {[
                  {
                    risk: "Buyer stops paying",
                    protection: "Automated late payment detection, escalation notices, grace period tracking, and default proceedings. Keyloom handles enforcement so you don't have to.",
                  },
                  {
                    risk: "Buyer damages property",
                    protection: "Agreements include maintenance obligations. Keyloom's agreement builder lets you specify insurance and maintenance requirements as binding terms.",
                  },
                  {
                    risk: "Buyer misrepresents income",
                    protection: "Bank-connected income verification via Plaid. Buyers must prove income capacity before they can make offers.",
                  },
                  {
                    risk: "Legal complexity",
                    protection: "Keyloom's agreement builder generates legally structured documents based on your state's requirements. E-signature integration creates a clear, timestamped record.",
                  },
                  {
                    risk: "Seller passes away",
                    protection: "Beneficiary designation ensures payments continue to your spouse, children, or trust automatically.",
                  },
                ].map((item) => (
                  <div key={item.risk} className="rounded-2xl border border-primary/10 bg-white p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                    <h3 className="font-semibold text-red-600">Risk: {item.risk}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      <span className="font-medium text-green-700">Protection:</span>{" "}
                      {item.protection}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tax Considerations */}
            <div>
              <h2 className="text-2xl font-bold">
                <span className="gradient-text">Tax</span> Considerations
              </h2>
              <div className="mt-4 space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  Seller financing through an installment sale can offer significant
                  tax benefits compared to a traditional lump-sum sale. Under IRS
                  rules, when you receive payments over multiple years, you may
                  report capital gains proportionally as payments are received rather
                  than all in the year of sale.
                </p>
                <p>
                  This can keep you in a lower tax bracket, reduce your total tax
                  bill, and avoid triggering higher Medicare premiums or Social
                  Security taxation thresholds that come with large one-time income events.
                </p>
                <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-4 text-yellow-800">
                  <p className="font-medium">Important Disclaimer</p>
                  <p className="mt-1">
                    Tax laws are complex and vary by state. The information above is
                    for educational purposes only and does not constitute tax advice.
                    Consult a qualified tax professional or CPA before making decisions
                    based on tax considerations.
                  </p>
                </div>
              </div>
            </div>

            {/* Getting Started */}
            <div className="relative overflow-hidden rounded-2xl p-8 text-center">
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary to-emerald-600" />
              <h2 className="text-2xl font-bold text-white">Ready to Try Seller Financing?</h2>
              <p className="mt-4 text-white/80">
                Keyloom handles the complexity — verification, agreements, payments,
                and enforcement — so you can focus on your retirement.
              </p>
              <div className="mt-6 flex justify-center gap-4">
                <Link
                  href="/register?role=seller"
                  className="rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-primary shadow-sm hover:bg-white/90 transition"
                >
                  List My Property
                </Link>
                <Link
                  href="/for-sellers"
                  className="btn-secondary rounded-xl px-6 py-3 text-sm border-white/20 text-white hover:bg-white/10"
                >
                  Learn More for Sellers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
