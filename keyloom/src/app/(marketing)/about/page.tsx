import Link from "next/link";

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        {/* Blur decorations */}
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-emerald-200/40 to-green-300/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-green-200/30 to-emerald-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center">
              <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
                Our Story
              </span>
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
              About <span className="gradient-text">Keyloom</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              We&apos;re building the infrastructure for a fairer real estate market —
              one where homeowners can retire on their own terms and buyers can
              build ownership without bank gatekeeping.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="relative py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/50 to-white" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold">
              Our <span className="gradient-text">Mission</span>
            </h2>
            <div className="mt-4 space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                Millions of Americans over 60 are sitting on their largest asset —
                their home — while struggling with retirement income. At the same
                time, millions of working Americans are locked out of home ownership
                by a financial system that requires bank approval, strong credit
                history, and large down payments.
              </p>
              <p>
                Keyloom exists to connect these two groups. We provide the
                marketplace, verification infrastructure, legal framework, and
                payment automation that makes seller-financed real estate safe,
                simple, and accessible.
              </p>
              <p>
                Our mission is to unlock home equity as retirement income while
                expanding the path to home ownership — creating value on both sides
                of every transaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold">
              Our <span className="gradient-text">Values</span>
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Trust First",
                  desc: "Every feature starts with the question: does this make both parties safer? Verification, escrow, automated enforcement, and beneficiary protection aren't add-ons — they're the foundation.",
                },
                {
                  title: "Radical Transparency",
                  desc: "No hidden fees, no fine print tricks. Sellers know exactly what they'll receive. Buyers know exactly what they'll pay. Our pricing is public and our terms are plain-language.",
                },
                {
                  title: "Financial Inclusion",
                  desc: "The traditional mortgage system excludes millions of capable buyers. We believe the ability to make consistent monthly payments matters more than a credit score algorithm.",
                },
                {
                  title: "Retirement Dignity",
                  desc: "Every homeowner who spent decades building equity deserves a dignified way to convert it into retirement income — without predatory fees, confusing products, or losing control.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-primary/10 bg-white p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-green-600 group-hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Build */}
      <section className="relative py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/50 to-white" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold">
              What We <span className="gradient-text">Build</span>
            </h2>
            <div className="mt-4 space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                Keyloom is a full-stack platform that handles every stage of a
                seller-financed real estate transaction:
              </p>
            </div>
            <div className="mt-6 space-y-3">
              {[
                {
                  title: "Marketplace",
                  desc: "Property listings with full financial analysis, smart matching between sellers and buyers, and integrated communication.",
                },
                {
                  title: "Trust Infrastructure",
                  desc: "Identity verification, income verification, property verification, buyer trust scores, and seller reputation systems.",
                },
                {
                  title: "Transaction Engine",
                  desc: "Agreement builder, e-signature integration, escrow management, and legally structured contracts tailored by state.",
                },
                {
                  title: "Payment Automation",
                  desc: "Scheduled payments, late detection, grace period management, default proceedings, and beneficiary routing.",
                },
                {
                  title: "Intelligence Layer",
                  desc: "AI-powered income analysis, property matching, contract explanation, and negotiation assistance.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group flex gap-3 rounded-2xl border border-primary/10 bg-white p-4 transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-green-600 group-hover:text-white">
                    {item.title[0]}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{item.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* By the Numbers */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold">
              The <span className="gradient-text">Opportunity</span>
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-primary/10 bg-white p-6 text-center transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                <p className="text-3xl font-bold text-primary">$12.4T</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Home equity held by Americans 55+
                </p>
              </div>
              <div className="rounded-2xl border border-primary/10 bg-white p-6 text-center transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                <p className="text-3xl font-bold text-primary">40%</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Of retirees rely solely on Social Security
                </p>
              </div>
              <div className="rounded-2xl border border-primary/10 bg-white p-6 text-center transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                <p className="text-3xl font-bold text-primary">48M</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Renters who can afford payments but not mortgages
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl bg-gradient-to-br from-emerald-600 to-green-700 p-8 text-center text-white shadow-xl shadow-green-900/20">
              <h2 className="text-xl font-bold">Join the Movement</h2>
              <p className="mt-2 text-emerald-100">
                Whether you&apos;re looking to generate retirement income or build
                ownership, Keyloom is here for you.
              </p>
              <div className="mt-6 flex justify-center gap-4">
                <Link
                  href="/register"
                  className="rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-emerald-700 shadow-sm transition hover:bg-emerald-50"
                >
                  Get Started
                </Link>
                <Link
                  href="/careers"
                  className="btn-secondary rounded-xl border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                >
                  We&apos;re Hiring
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
