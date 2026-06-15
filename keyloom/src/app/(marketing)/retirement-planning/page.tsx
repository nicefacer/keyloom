import Link from "next/link";

export default function RetirementPlanning() {
  return (
    <>
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/50 to-white" />
        <div className="absolute -top-24 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-24 left-0 -z-10 h-[300px] w-[300px] rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              Retirement Planning
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Home Equity as a{" "}
              <span className="gradient-text">Retirement Strategy</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              For many Americans, their home is their largest asset. Learn how
              seller financing can convert that equity into the reliable monthly
              income you need in retirement.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-16">
            {/* The Retirement Gap */}
            <div>
              <h2 className="text-2xl font-bold">
                The Retirement <span className="gradient-text">Income Gap</span>
              </h2>
              <div className="mt-4 space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  According to the Federal Reserve&apos;s Survey of Consumer Finances,
                  the median retirement savings for Americans aged 55-64 is around
                  $134,000 — enough to provide roughly $560/month over 20 years.
                  Meanwhile, the average monthly expenses for retirees exceed $4,000.
                </p>
                <p>
                  Social Security helps, but the average benefit is about $1,900/month.
                  That leaves a significant gap between income and expenses that
                  many retirees struggle to fill.
                </p>
                <p>
                  Yet the same demographic — Americans 55+ — holds an estimated
                  $12.4 trillion in home equity. For most, their home is their
                  single largest asset, often worth more than all their other
                  retirement savings combined.
                </p>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-primary/10 bg-white p-4 text-center transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                  <p className="text-2xl font-bold text-red-600">$4,000+</p>
                  <p className="text-xs text-muted-foreground">Avg. Monthly Retirement Expenses</p>
                </div>
                <div className="rounded-2xl border border-primary/10 bg-white p-4 text-center transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                  <p className="text-2xl font-bold text-yellow-600">$1,900</p>
                  <p className="text-xs text-muted-foreground">Avg. Social Security Benefit</p>
                </div>
                <div className="rounded-2xl border border-primary/10 bg-white p-4 text-center transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                  <p className="text-2xl font-bold text-primary">$2,100+</p>
                  <p className="text-xs text-muted-foreground">Monthly Gap to Fill</p>
                </div>
              </div>
            </div>

            {/* Options Compared */}
            <div>
              <h2 className="text-2xl font-bold">
                Options for Accessing <span className="gradient-text">Home Equity</span>
              </h2>
              <div className="mt-6 space-y-4">
                {[
                  {
                    option: "Traditional Home Sale",
                    pros: "Full equity access at once. Clean break from property.",
                    cons: "5-6% agent fees. Full capital gains tax hit. You must find new housing. Lump sum management risk — studies show retirees who receive windfalls tend to overspend early.",
                    verdict: "Good if you want to relocate, but expensive and requires financial discipline with the lump sum.",
                  },
                  {
                    option: "Reverse Mortgage (HECM)",
                    pros: "Stay in your home. No monthly payments required.",
                    cons: "High origination fees ($6,000-$20,000+). Accruing interest reduces equity over time. Complex terms. Heirs may inherit less. Must maintain property and pay taxes/insurance.",
                    verdict: "Can work for some, but expensive and erodes the asset you're trying to monetize.",
                  },
                  {
                    option: "Home Equity Line of Credit (HELOC)",
                    pros: "Flexible access to funds. Keep living in your home.",
                    cons: "It's debt — you must make payments. Variable interest rates. Can be called in or frozen. Doesn't solve the income problem, just creates a new expense.",
                    verdict: "Better for short-term needs, not as a retirement income strategy.",
                  },
                  {
                    option: "Seller Financing via Keyloom",
                    pros: "Predictable monthly income like a pension. No agent fees. Tax advantages with installment sale treatment. Beneficiary protection. Automated payment enforcement.",
                    cons: "You give up property over time. Income depends on buyer making payments (mitigated by Keyloom's verification and enforcement). Takes longer to receive full value.",
                    verdict: "Ideal for homeowners who want steady retirement income, tax efficiency, and family protection.",
                  },
                ].map((item) => (
                  <div key={item.option} className="rounded-2xl border border-primary/10 bg-white p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                    <h3 className="font-semibold">{item.option}</h3>
                    <div className="mt-3 space-y-2 text-sm">
                      <p>
                        <span className="font-medium text-green-700">Pros:</span>{" "}
                        <span className="text-muted-foreground">{item.pros}</span>
                      </p>
                      <p>
                        <span className="font-medium text-red-600">Cons:</span>{" "}
                        <span className="text-muted-foreground">{item.cons}</span>
                      </p>
                      <p>
                        <span className="font-medium">Bottom line:</span>{" "}
                        <span className="text-muted-foreground">{item.verdict}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Planning Your Income */}
            <div>
              <h2 className="text-2xl font-bold">
                Planning Your <span className="gradient-text">Seller-Financed Income</span>
              </h2>
              <div className="mt-4 space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  When structuring a seller-financed sale for retirement income,
                  consider these factors:
                </p>
              </div>
              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Monthly Amount",
                    desc: "Calculate your gap between Social Security/pension income and monthly expenses. Your seller-financed payment should ideally fill this gap. On a $300,000 home over 15 years, that's roughly $1,667/month before any interest premium.",
                  },
                  {
                    title: "Term Length",
                    desc: "Shorter terms (10 years) mean higher monthly payments but less total risk. Longer terms (20-30 years) provide lower monthly income but longer coverage. Many sellers choose 15-year terms as a balance.",
                  },
                  {
                    title: "Down Payment",
                    desc: "A larger down payment reduces your ongoing risk and provides an immediate cash cushion. 10-20% is common. This upfront amount can cover moving costs, emergency fund, or immediate needs.",
                  },
                  {
                    title: "Interest Component",
                    desc: "Sellers can charge interest on the financed amount, increasing total income received. Even a modest 3-4% rate significantly increases total returns over 15+ years. Check state usury limits.",
                  },
                  {
                    title: "Inflation Consideration",
                    desc: "Fixed monthly payments lose purchasing power over time. Consider structuring agreements with periodic payment increases, or set payments high enough to account for moderate inflation over the term.",
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-primary/10 bg-white p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="relative overflow-hidden rounded-2xl p-8 text-center">
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary to-emerald-600" />
              <h2 className="text-2xl font-bold text-white">Explore Your Options</h2>
              <p className="mt-4 text-white/80">
                Use Keyloom&apos;s AI income analyzer to estimate your potential
                monthly retirement income based on your property value and
                desired terms.
              </p>
              <div className="mt-6 flex justify-center gap-4">
                <Link
                  href="/register?role=seller"
                  className="rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-primary shadow-sm hover:bg-white/90 transition"
                >
                  Get Started
                </Link>
                <Link
                  href="/seller-financing-guide"
                  className="btn-secondary rounded-xl px-6 py-3 text-sm border-white/20 text-white hover:bg-white/10"
                >
                  Seller Financing Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
