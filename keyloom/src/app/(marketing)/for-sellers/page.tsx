import Link from "next/link";

export default function ForSellers() {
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
              For Homeowners
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Turn Your Home Into <span className="gradient-text">Retirement Income</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              You&apos;ve spent decades building equity. Keyloom helps you convert it
              into predictable monthly income — without selling to a stranger at a
              discount or paying realtor commissions.
            </p>
            <div className="mt-8">
              <Link href="/register?role=seller" className="btn-primary rounded-xl px-8 py-3.5 text-sm">
                List My Property
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold">Why Homeowners Choose <span className="gradient-text">Keyloom</span></h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {[
                {
                  title: "Predictable Monthly Income",
                  desc: "Instead of a lump-sum sale, receive steady monthly payments that function like a pension. Set your own terms — monthly amount, duration, and down payment.",
                  icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                },
                {
                  title: "No Commissions or Agent Fees",
                  desc: "Traditional sales cost 5-6% in commissions. On a $400,000 home, that's $24,000 gone. Keyloom charges a flat 2.5% on collected payments — only when you get paid.",
                  icon: "M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z",
                },
                {
                  title: "Tax Advantages",
                  desc: "Installment sales can spread your capital gains tax liability over the term, potentially saving thousands compared to a lump-sum sale.",
                  icon: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z",
                },
                {
                  title: "Verified, Trustworthy Buyers",
                  desc: "Every buyer passes identity and income verification. You see their financial capacity and platform behavior history before accepting any offer.",
                  icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                },
                {
                  title: "Beneficiary Protection",
                  desc: "If something happens to you, payments automatically continue to your designated beneficiary — spouse, child, or trust. Your family's income is protected.",
                  icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
                },
                {
                  title: "Automated Payment Enforcement",
                  desc: "Late payment detection, grace periods, late fees, and default proceedings are handled by the platform. You don't chase payments.",
                  icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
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
                <strong className="text-foreground">Margaret, 67, owns a home worth $350,000</strong> in Austin, TX.
                She lists on Keyloom asking for $30,000 down and $2,200/month over 15 years.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                <div className="rounded-2xl bg-gradient-to-br from-primary/5 to-emerald-50 p-5 text-center">
                  <p className="text-3xl font-bold gradient-text">$2,200</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">Monthly Income</p>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-primary/5 to-emerald-50 p-5 text-center">
                  <p className="text-3xl font-bold gradient-text">$30,000</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">Upfront Down Payment</p>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-primary/5 to-emerald-50 p-5 text-center">
                  <p className="text-3xl font-bold gradient-text">$426,000</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">Total Over 15 Years</p>
                </div>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                Compared to a traditional sale at $350,000 minus ~$21,000 in realtor fees = $329,000 net.
                With Keyloom, Margaret receives $426,000 total — <strong className="text-primary">$97,000 more</strong> — with tax advantages on the installment income.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Features */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold">Your Seller <span className="gradient-text">Dashboard</span></h2>
            <p className="mt-4 text-muted-foreground">
              Once you list, you get a full dashboard to manage everything:
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Monthly income tracking with payment status",
                "Portfolio value and equity breakdown",
                "Buyer health scores and verification status",
                "Retirement income forecast charts",
                "Offer management with accept/reject/counter",
                "Agreement builder with customizable terms",
                "Payment history with late payment alerts",
                "Beneficiary management center",
                "Document vault for contracts and records",
                "Direct messaging with verified buyers",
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
          <h2 className="text-3xl font-bold text-white">Start Earning Retirement Income</h2>
          <p className="mx-auto mt-4 max-w-xl text-emerald-100">
            List your property in minutes. Our platform handles verification,
            agreements, payments, and enforcement.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/register?role=seller"
              className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary shadow-lg shadow-black/10 hover:bg-emerald-50 transition-all duration-200"
            >
              List My Property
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
