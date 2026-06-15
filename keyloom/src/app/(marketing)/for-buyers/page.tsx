import Link from "next/link";

export default function ForBuyers() {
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
              For Buyers
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Own a Home <span className="gradient-text">Without a Bank</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Keyloom connects you directly with homeowners offering seller
              financing. No bank approval, no mortgage broker, no credit score
              gatekeeping. If you can make monthly payments, you can build ownership.
            </p>
            <div className="mt-8">
              <Link href="/register?role=buyer" className="btn-primary rounded-xl px-8 py-3.5 text-sm">
                Find a Home
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold">Why Buyers Choose <span className="gradient-text">Keyloom</span></h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {[
                {
                  title: "No Bank Approval Required",
                  desc: "Seller financing means you negotiate directly with the homeowner. No credit score minimums, no underwriting committees, no 45-day closing timelines.",
                  icon: "M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636",
                },
                {
                  title: "Lower Down Payments",
                  desc: "Traditional mortgages require 3-20% down plus closing costs. On Keyloom, down payments are set by sellers and are often more flexible — many accept 5-10%.",
                  icon: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z",
                },
                {
                  title: "Build Equity from Day One",
                  desc: "Every monthly payment builds your ownership stake. Your buyer dashboard tracks exactly how much equity you've built and your projected completion date.",
                  icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
                },
                {
                  title: "Full Financial Transparency",
                  desc: "Every listing includes detailed analysis: purchase price breakdown, monthly schedule, expected ROI, rental income potential, and cash flow projections.",
                  icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                },
                {
                  title: "Investment Opportunities",
                  desc: "Many properties are multi-family or rental-suitable. Find cash-flow-positive properties where rental income exceeds your monthly payment.",
                  icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
                },
                {
                  title: "Build Your Reputation",
                  desc: "On-time payments, maintenance, and good communication build your reputation score. A strong score unlocks better properties and seller trust.",
                  icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
                },
              ].map((item) => (
                <div key={item.title} className="group rounded-2xl border border-primary/10 bg-white p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-0.5">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-emerald-600 group-hover:text-white group-hover:shadow-md group-hover:shadow-primary/20">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d={item.icon} /></svg>
                  </div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Example Scenario */}
      <section className="relative py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/50 to-white" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold">Example <span className="gradient-text">Scenario</span></h2>
            <div className="mt-8 rounded-3xl border border-primary/10 bg-white p-8 shadow-xl shadow-primary/5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                <strong className="text-foreground">David, 32, self-employed freelancer</strong> finds a
                duplex listed at $280,000 with $15,000 down and $1,800/month over 15 years.
                He rents out one unit for $1,200/month.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                <div className="rounded-2xl bg-gradient-to-br from-primary/5 to-emerald-50 p-5 text-center">
                  <p className="text-3xl font-bold gradient-text">$1,800</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">Monthly Payment</p>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50 p-5 text-center">
                  <p className="text-3xl font-bold text-emerald-600">$1,200</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">Rental Income</p>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-primary/5 to-emerald-50 p-5 text-center">
                  <p className="text-3xl font-bold gradient-text">$600</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">Net Monthly Cost</p>
                </div>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                David builds equity in a $280,000 property for an effective cost of $600/month.
                No bank would approve him as self-employed with variable income — but the seller
                accepted his verified income proof and strong platform trust score.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Features */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold">Your Buyer <span className="gradient-text">Dashboard</span></h2>
            <p className="mt-4 text-muted-foreground">
              Everything you need to discover, purchase, and manage properties:
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Property discovery with advanced filters",
                "Full financial analysis for every listing",
                "Ownership progress tracking with equity built",
                "Payment schedule with upcoming due dates",
                "Portfolio management across multiple properties",
                "Rental income and expense tracking",
                "Document vault for contracts and records",
                "Reputation score with factor breakdown",
                "Direct messaging with verified sellers",
                "AI-powered property recommendations",
              ].map((feature) => (
                <div key={feature} className="flex items-start gap-3 rounded-xl border border-primary/5 bg-white p-3 text-sm">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-emerald-600">
                    <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary to-emerald-600" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-bold text-white">Start Building Ownership Today</h2>
          <p className="mx-auto mt-4 max-w-xl text-emerald-100">
            Create a free account, get verified, and start browsing properties
            available with seller financing.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/register?role=buyer"
              className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary shadow-lg shadow-black/10 hover:bg-emerald-50 transition-all duration-200"
            >
              Find a Home
            </Link>
            <Link
              href="/how-it-works"
              className="btn-secondary rounded-xl border-white/30 px-6 py-3 text-sm text-white hover:bg-white/10 hover:text-white"
            >
              See How It Works
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
