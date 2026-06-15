import Link from "next/link";

export default function HowItWorks() {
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
              Platform Overview
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              How <span className="gradient-text">Keyloom</span> Works
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Keyloom is a marketplace that connects homeowners ready to sell with
              buyers who want affordable ownership — using seller financing instead
              of banks.
            </p>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold">The Problem We <span className="gradient-text">Solve</span></h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="group rounded-2xl border border-red-100 bg-gradient-to-br from-red-50/50 to-white p-6 transition-all duration-300 hover:shadow-lg hover:shadow-red-100/50">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h3 className="font-semibold text-red-700">For Homeowners 60+</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  You have significant home equity but need predictable monthly
                  income for retirement. Traditional home sales leave you with a
                  lump sum that&apos;s hard to manage, and reverse mortgages are
                  expensive and confusing.
                </p>
              </div>
              <div className="group rounded-2xl border border-red-100 bg-gradient-to-br from-red-50/50 to-white p-6 transition-all duration-300 hover:shadow-lg hover:shadow-red-100/50">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h3 className="font-semibold text-red-700">For Buyers</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Traditional mortgages require strong credit, large down
                  payments, and bank approval. Self-employed, young, or
                  credit-rebuilding buyers get locked out — even when they can
                  afford monthly payments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step for Sellers */}
      <section className="relative py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/50 to-white" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold">
              For Sellers: Your Path to <span className="gradient-text">Retirement Income</span>
            </h2>
            <div className="mt-10 space-y-6">
              {[
                {
                  step: "1",
                  title: "List Your Property",
                  desc: "Create a listing with your desired sale price, down payment, monthly payment, and term length. Upload photos, inspection reports, and disclosures. Our platform guides you through every field.",
                },
                {
                  step: "2",
                  title: "Review Verified Buyers",
                  desc: "Every buyer on Keyloom is verified for identity and income before they can make offers. You see their trust score, payment capacity, and verification status upfront — no guessing.",
                },
                {
                  step: "3",
                  title: "Negotiate & Build an Agreement",
                  desc: "Accept, reject, or counter offers. Once you agree on terms, use our agreement builder to set down payment, monthly amount, term, late fees, grace periods, and obligations.",
                },
                {
                  step: "4",
                  title: "Sign Digitally",
                  desc: "Both parties sign the agreement electronically through our integrated e-signature system. The agreement is stored securely and accessible anytime from your dashboard.",
                },
                {
                  step: "5",
                  title: "Receive Monthly Income",
                  desc: "Payments are scheduled automatically. Track every payment from your seller dashboard — see what's collected, what's upcoming, and get notified of any late payments.",
                },
              ].map((item) => (
                <div key={item.step} className="group flex gap-5 rounded-2xl border border-primary/10 bg-white p-5 transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-emerald-600 text-sm font-bold text-white shadow-md shadow-primary/20">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step for Buyers */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold">
              For Buyers: Your Path to <span className="gradient-text">Ownership</span>
            </h2>
            <div className="mt-10 space-y-6">
              {[
                {
                  step: "1",
                  title: "Create Your Profile & Get Verified",
                  desc: "Sign up, verify your identity and income. This builds your trust score and shows sellers you're a serious, qualified buyer.",
                },
                {
                  step: "2",
                  title: "Discover Properties",
                  desc: "Browse listings filtered by location, price, monthly payment, property type, and more. Every listing includes full financial analysis — ROI, cash flow, rental yield.",
                },
                {
                  step: "3",
                  title: "Make an Offer",
                  desc: "Submit your proposed down payment and monthly terms. Sellers see your verification status and trust score alongside your offer.",
                },
                {
                  step: "4",
                  title: "Sign & Start Building Equity",
                  desc: "Once terms are agreed, sign digitally and begin making payments. Track your ownership progress, equity built, and remaining balance from your buyer dashboard.",
                },
                {
                  step: "5",
                  title: "Own the Property",
                  desc: "When payments are complete, the property is fully yours. Throughout the process, you build a reputation score that unlocks better opportunities.",
                },
              ].map((item) => (
                <div key={item.step} className="group flex gap-5 rounded-2xl border border-primary/10 bg-white p-5 transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-emerald-600 text-sm font-bold text-white shadow-md shadow-primary/20">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Safety */}
      <section className="relative py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/50 to-white" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold">Trust & Safety <span className="gradient-text">Built In</span></h2>
            <p className="mt-4 text-muted-foreground">
              Every transaction on Keyloom is protected by multiple layers of
              verification and enforcement.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { title: "Identity Verification", desc: "Government ID verification for every user", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
                { title: "Income Verification", desc: "Bank-connected income proof via Plaid", icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
                { title: "Property Verification", desc: "Ownership confirmation, lien checks, tax status", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
                { title: "Automated Defaults", desc: "Late payment detection, grace periods, and enforcement", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
                { title: "Beneficiary Protection", desc: "Payments continue to beneficiaries if seller passes", icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" },
                { title: "Escrow System", desc: "Secure escrow for down payments and disputed amounts", icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" },
              ].map((item) => (
                <div key={item.title} className="group rounded-2xl border border-primary/10 bg-white p-5 transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-emerald-600 group-hover:text-white group-hover:shadow-md group-hover:shadow-primary/20">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d={item.icon} /></svg>
                  </div>
                  <p className="font-semibold text-sm">{item.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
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
          <h2 className="text-3xl font-bold text-white">Ready to Get Started?</h2>
          <p className="mx-auto mt-4 max-w-xl text-emerald-100">
            Whether you&apos;re a homeowner looking for retirement income or a buyer
            seeking affordable ownership, Keyloom makes it simple.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/register?role=seller"
              className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary shadow-lg shadow-black/10 hover:bg-emerald-50 transition-all duration-200"
            >
              I&apos;m a Seller
            </Link>
            <Link
              href="/register?role=buyer"
              className="btn-secondary rounded-xl border-white/30 px-6 py-3 text-sm text-white hover:bg-white/10 hover:text-white"
            >
              I&apos;m a Buyer
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
