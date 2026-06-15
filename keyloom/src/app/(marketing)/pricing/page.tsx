import Link from "next/link";

export default function Pricing() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-green-50" />
          <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-gradient-to-bl from-emerald-100/50 to-transparent blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-green-100/50 to-transparent blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
              Pricing
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Simple, <span className="gradient-text">Transparent</span> Pricing
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              No upfront fees. No listing charges. You only pay when money moves.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
            {/* Seller Pricing */}
            <div className="relative rounded-3xl border-2 border-primary bg-white p-8 shadow-xl shadow-primary/10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="rounded-full bg-gradient-to-r from-primary to-emerald-600 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-primary/20">
                  Most Popular
                </span>
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-primary">For Sellers</p>
                <p className="mt-4 text-6xl font-bold gradient-text">2.5%</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  of each collected payment
                </p>
              </div>
              <div className="mt-8 space-y-4">
                <h3 className="font-semibold text-sm">What&apos;s included:</h3>
                <ul className="space-y-3">
                  {[
                    "Unlimited property listings",
                    "Buyer verification & trust scores",
                    "Agreement builder with legal framework",
                    "Automated payment collection",
                    "Late payment enforcement & default management",
                    "Beneficiary protection system",
                    "E-signature integration",
                    "Payment tracking dashboard",
                    "Document vault & storage",
                    "Direct messaging with buyers",
                    "AI-powered income analysis",
                    "Customer support",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-emerald-600">
                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 text-center">
                <Link href="/register?role=seller" className="btn-primary inline-block rounded-xl px-8 py-3 text-sm">
                  Start Selling
                </Link>
              </div>
            </div>

            {/* Buyer Pricing */}
            <div className="rounded-3xl border border-primary/10 bg-white p-8 shadow-lg shadow-primary/5">
              <div className="text-center">
                <p className="text-sm font-semibold text-primary">For Buyers</p>
                <p className="mt-4 text-6xl font-bold gradient-text">Free</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  to browse, make offers, and sign
                </p>
              </div>
              <div className="mt-8 space-y-4">
                <h3 className="font-semibold text-sm">What&apos;s included:</h3>
                <ul className="space-y-3">
                  {[
                    "Unlimited property browsing",
                    "Full financial analysis per listing",
                    "Identity & income verification",
                    "Offer submission & negotiation",
                    "Digital agreement signing",
                    "Ownership progress tracking",
                    "Portfolio management tools",
                    "Rental income tracking",
                    "Reputation score building",
                    "Document vault & storage",
                    "Direct messaging with sellers",
                    "AI-powered property recommendations",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-emerald-600">
                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 text-center">
                <Link href="/register?role=buyer" className="btn-secondary inline-block rounded-xl px-8 py-3 text-sm">
                  Start Buying
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Comparison */}
      <section className="relative py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/50 to-white" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center">How We <span className="gradient-text">Compare</span></h2>
            <p className="mt-4 text-center text-muted-foreground">
              On a $350,000 home sale:
            </p>
            <div className="mt-8 overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-lg shadow-primary/5">
              <table className="w-full text-sm">
                <thead className="bg-gradient-to-r from-primary/5 to-emerald-50">
                  <tr>
                    <th className="px-5 py-4 text-left font-semibold text-foreground">Method</th>
                    <th className="px-5 py-4 text-right font-semibold text-foreground">Fees</th>
                    <th className="px-5 py-4 text-right font-semibold text-foreground">Net to Seller</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/5">
                  <tr className="hover:bg-primary/[0.02] transition-colors">
                    <td className="px-5 py-4">Traditional Agent Sale</td>
                    <td className="px-5 py-4 text-right font-medium text-red-600">$17,500 - $21,000</td>
                    <td className="px-5 py-4 text-right">$329,000 - $332,500</td>
                  </tr>
                  <tr className="hover:bg-primary/[0.02] transition-colors">
                    <td className="px-5 py-4">iBuyer (Opendoor, etc.)</td>
                    <td className="px-5 py-4 text-right font-medium text-red-600">$17,500 - $26,250</td>
                    <td className="px-5 py-4 text-right">$323,750 - $332,500</td>
                  </tr>
                  <tr className="hover:bg-primary/[0.02] transition-colors">
                    <td className="px-5 py-4">Reverse Mortgage</td>
                    <td className="px-5 py-4 text-right font-medium text-red-600">$10,000+ origination</td>
                    <td className="px-5 py-4 text-right text-muted-foreground">Reduces equity over time</td>
                  </tr>
                  <tr className="bg-gradient-to-r from-primary/5 to-emerald-50/50">
                    <td className="px-5 py-4 font-semibold text-primary">Keyloom</td>
                    <td className="px-5 py-4 text-right font-bold text-emerald-600">2.5% of payments received</td>
                    <td className="px-5 py-4 text-right font-bold gradient-text">$350,000+ (total with interest)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center">Pricing <span className="gradient-text">FAQ</span></h2>
            <div className="mt-8 space-y-4">
              {[
                {
                  q: "When do sellers pay the 2.5% fee?",
                  a: "The fee is deducted automatically from each payment received. If a buyer pays you $2,000/month, you receive $1,950 and $50 goes to Keyloom. You never pay upfront.",
                },
                {
                  q: "Are there any hidden fees?",
                  a: "No. The 2.5% platform fee is the only charge. There are no listing fees, signup fees, closing costs, or annual charges.",
                },
                {
                  q: "What if a buyer stops paying?",
                  a: "You don't pay any fees on missed payments. Keyloom's automated default engine handles late notices, grace periods, and enforcement at no additional cost.",
                },
                {
                  q: "Do buyers pay any fees?",
                  a: "No. Buyer accounts are completely free. Browsing, verification, offers, signing, and dashboard access are all included at no charge.",
                },
              ].map((item) => (
                <div key={item.q} className="group rounded-2xl border border-primary/10 bg-white p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
                  <h3 className="font-semibold">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
