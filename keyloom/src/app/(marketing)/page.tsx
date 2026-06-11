import Link from "next/link";

export default function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-green-50 to-white py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              Turn Home Equity Into{" "}
              <span className="text-primary">Retirement Income</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Keyloom connects homeowners who want predictable monthly retirement
              income with buyers who want affordable home ownership — no banks,
              no realtors, no stress.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/register"
                className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-90 transition"
              >
                Get Started
              </Link>
              <Link
                href="#how-it-works"
                className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition"
              >
                How it works &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              How Keyloom Works
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A simpler way to transfer home ownership
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-3">
            {/* Seller Flow */}
            <div className="rounded-2xl border bg-card p-8 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-xl font-bold text-primary">
                1
              </div>
              <h3 className="text-lg font-semibold">List Your Property</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Set your price, desired down payment, and monthly payment terms.
                We handle the rest.
              </p>
            </div>
            <div className="rounded-2xl border bg-card p-8 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-xl font-bold text-primary">
                2
              </div>
              <h3 className="text-lg font-semibold">Review Verified Buyers</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Every buyer is verified for identity, income, and payment
                capacity before they can make an offer.
              </p>
            </div>
            <div className="rounded-2xl border bg-card p-8 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-xl font-bold text-primary">
                3
              </div>
              <h3 className="text-lg font-semibold">Receive Monthly Income</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Accept an offer and start receiving automated monthly retirement
                income payments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Sided Value Prop */}
      <section className="bg-muted/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Sellers */}
            <div className="rounded-2xl border bg-card p-10">
              <h3 className="text-2xl font-bold text-primary">
                For Homeowners (60+)
              </h3>
              <p className="mt-2 text-muted-foreground">
                Turn your home into a retirement income stream
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Predictable monthly retirement income",
                  "No realtor commissions or fees",
                  "Verified, trustworthy buyers",
                  "Legal protection & automated payments",
                  "Tax advantages with installment sales",
                  "Beneficiary protection for your family",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 text-primary font-bold">&#10003;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Buyers */}
            <div className="rounded-2xl border bg-card p-10">
              <h3 className="text-2xl font-bold text-primary">For Buyers</h3>
              <p className="mt-2 text-muted-foreground">
                Build ownership without a traditional mortgage
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "No bank approval required",
                  "Lower down payments",
                  "Flexible qualification criteria",
                  "Build equity from day one",
                  "Investment property opportunities",
                  "Transparent financial analysis",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 text-primary font-bold">&#10003;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Join Keyloom today and discover a better way to transfer home
            ownership.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/register?role=seller"
              className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-90 transition"
            >
              List My Property
            </Link>
            <Link
              href="/register?role=buyer"
              className="rounded-lg border border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-primary/5 transition"
            >
              Find a Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
