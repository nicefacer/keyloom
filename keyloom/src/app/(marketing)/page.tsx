import Link from "next/link";
import { TestimonialCarousel } from "@/components/marketing/testimonial-carousel";

export default function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 sm:py-36">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-green-50" />
          <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-gradient-to-bl from-emerald-100/60 to-transparent blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-green-100/50 to-transparent blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] rounded-full bg-gradient-radial from-primary/[0.03] to-transparent" />
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
              </span>
              The future of real estate is here
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight text-foreground sm:text-7xl leading-[1.1]">
              Turn Home Equity Into{" "}
              <span className="gradient-text">
                Retirement Income
              </span>
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Keyloom connects homeowners who want predictable monthly retirement
              income with buyers who want affordable home ownership — no banks,
              no realtors, no stress.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/register"
                className="rounded-2xl btn-primary px-8 py-4 text-base"
              >
                Get Started Free
              </Link>
              <Link
                href="/how-it-works"
                className="group flex items-center gap-2 rounded-2xl btn-secondary px-8 py-4 text-base"
              >
                How it works
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                <span>Verified buyers &amp; sellers</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                <span>Secured transactions</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <span>2.5% flat fee only</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative -mt-4 z-10">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="rounded-3xl border border-primary/10 bg-white shadow-2xl shadow-primary/5 p-8 sm:p-10">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              {[
                { value: "$12.4T", label: "Home equity held by 55+" },
                { value: "40%", label: "Retirees on Social Security alone" },
                { value: "48M", label: "Renters locked out of ownership" },
                { value: "2.5%", label: "Our only fee — on payments received" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-extrabold gradient-text sm:text-4xl">{stat.value}</p>
                  <p className="mt-1.5 text-xs text-muted-foreground leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Simple Process</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              How Keyloom Works
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Three steps to a smarter way of transferring home ownership
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              {
                step: "01",
                icon: (
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                  </svg>
                ),
                title: "List Your Property",
                desc: "Set your price, desired down payment, and monthly payment terms. Upload photos and docs — our platform guides you through every step.",
                color: "from-emerald-500 to-green-600",
              },
              {
                step: "02",
                icon: (
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                ),
                title: "Review Verified Buyers",
                desc: "Every buyer is verified for identity, income, and payment capacity. See their trust score and financial profile before accepting any offer.",
                color: "from-green-500 to-teal-600",
              },
              {
                step: "03",
                icon: (
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                  </svg>
                ),
                title: "Receive Monthly Income",
                desc: "Accept an offer and start receiving automated monthly retirement income. Track everything from your personalized dashboard.",
                color: "from-teal-500 to-emerald-600",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="group relative rounded-3xl border border-primary/10 bg-white p-8 card-hover"
              >
                <div className={`mb-5 inline-flex items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} p-3.5 text-white shadow-lg shadow-primary/20`}>
                  {item.icon}
                </div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-primary/50">Step {item.step}</p>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two-Sided Value Prop */}
      <section className="relative py-24 sm:py-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/[0.03] via-emerald-50/50 to-white" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Two Sides, One Platform</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
              Built for Both Sides
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Sellers */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 p-10 text-white shadow-2xl shadow-primary/20">
              <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-white/5 blur-2xl" />
              <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-white/5 blur-2xl" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" /></svg>
                  FOR HOMEOWNERS 60+
                </div>
                <h3 className="mt-5 text-3xl font-bold">
                  Turn Your Home Into a Pension
                </h3>
                <p className="mt-3 text-white/80 leading-relaxed">
                  Convert decades of equity into predictable monthly retirement income
                </p>
                <ul className="mt-8 space-y-3.5">
                  {[
                    "Predictable monthly retirement income",
                    "Zero realtor commissions or fees",
                    "Verified, trustworthy buyers only",
                    "Legal protection & automated payments",
                    "Tax advantages with installment sales",
                    "Beneficiary protection for your family",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <svg className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-white/90">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/for-sellers"
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-emerald-700 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                >
                  Learn More
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                </Link>
              </div>
            </div>

            {/* Buyers */}
            <div className="relative overflow-hidden rounded-3xl border-2 border-primary/10 bg-white p-10 shadow-2xl shadow-primary/5">
              <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-gradient-to-bl from-emerald-50 to-transparent" />
              <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-gradient-to-tr from-green-50 to-transparent" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
                  FOR BUYERS
                </div>
                <h3 className="mt-5 text-3xl font-bold text-foreground">
                  Own a Home Without a Bank
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  Build ownership through flexible seller financing with no bank approval
                </p>
                <ul className="mt-8 space-y-3.5">
                  {[
                    "No bank approval required",
                    "Lower down payments",
                    "Flexible qualification criteria",
                    "Build equity from day one",
                    "Investment property opportunities",
                    "Transparent financial analysis",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <svg className="mt-0.5 h-5 w-5 shrink-0 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/for-buyers"
                  className="mt-8 inline-flex items-center gap-2 rounded-xl btn-primary px-6 py-3 text-sm"
                >
                  Learn More
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Safety */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Trust Infrastructure</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
              Safety at Every Step
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Multiple layers of verification and protection for both sides
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z", title: "Identity Verification", desc: "Government ID and address checks for every user on the platform" },
              { icon: "M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z", title: "Income Verification", desc: "Bank-connected proof of income via Plaid integration" },
              { icon: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z", title: "Property Verification", desc: "Ownership confirmation, lien checks, and tax status validation" },
              { icon: "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z", title: "Automated Enforcement", desc: "Late detection, grace periods, and default proceedings handled for you" },
              { icon: "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z", title: "Beneficiary Protection", desc: "Payments continue to your family if anything happens to you" },
              { icon: "M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z", title: "Secure Escrow", desc: "Down payments and disputed amounts held in secure escrow" },
            ].map((item) => (
              <div key={item.title} className="group rounded-2xl border border-primary/10 bg-white p-6 card-hover">
                <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-emerald-100 p-3 text-primary group-hover:from-primary group-hover:to-emerald-600 group-hover:text-white transition-all duration-300">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                  </svg>
                </div>
                <h3 className="font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <TestimonialCarousel />

      {/* CTA */}
      <section className="relative py-24 sm:py-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">
            Join thousands who are discovering a better way to transfer home
            ownership. Free to sign up, no commitment.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/register?role=seller"
              className="rounded-2xl bg-white px-8 py-4 text-base font-semibold text-emerald-700 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300"
            >
              List My Property
            </Link>
            <Link
              href="/register?role=buyer"
              className="rounded-2xl border-2 border-white/30 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              Find a Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
