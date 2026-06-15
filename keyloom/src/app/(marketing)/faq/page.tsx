import Link from "next/link";

export default function FAQ() {
  const sections = [
    {
      title: "General",
      items: [
        {
          q: "What is Keyloom?",
          a: "Keyloom is a marketplace that connects homeowners who want to sell their property through seller financing with buyers who want affordable home ownership without traditional bank mortgages. The seller receives predictable monthly payments as retirement income, and the buyer builds ownership over time.",
        },
        {
          q: "Is seller financing legal?",
          a: "Yes. Seller financing is legal in all 50 US states. It's a well-established method of real estate transfer that has been used for decades. Specific regulations vary by state — Keyloom's agreement builder accounts for state-specific requirements.",
        },
        {
          q: "How is Keyloom different from a real estate agent?",
          a: "Keyloom is not a brokerage — we're a platform that facilitates direct seller-to-buyer transactions with seller financing. Traditional agents charge 5-6% commission and facilitate lump-sum sales via bank mortgages. Keyloom charges 2.5% of payments collected and structures monthly payment agreements.",
        },
        {
          q: "Who is Keyloom for?",
          a: "Sellers: Homeowners (typically 60+) who want to convert home equity into monthly retirement income. Buyers: Anyone who wants home ownership but may not qualify for traditional mortgages — self-employed workers, credit-builders, first-time buyers, and real estate investors.",
        },
      ],
    },
    {
      title: "For Sellers",
      items: [
        {
          q: "How much will I receive monthly?",
          a: "You set your own terms — sale price, down payment, monthly payment, and term length. For example, a $300,000 home with $20,000 down and 15-year term would yield roughly $1,556/month (before any interest). Use our AI income analyzer after signing up to model different scenarios.",
        },
        {
          q: "What if the buyer stops paying?",
          a: "Keyloom's automated default engine handles enforcement: late payment detection, notices, grace period tracking, and default proceedings. If a buyer defaults, the contract terms govern remedies — which typically include contract termination and property recovery. You keep all payments received to that point.",
        },
        {
          q: "Do I have to move out immediately?",
          a: "The terms of your agreement dictate possession timing. Some sellers arrange leaseback periods or delayed possession. These details are negotiated between you and the buyer and formalized in the agreement.",
        },
        {
          q: "What happens if I pass away?",
          a: "Keyloom's beneficiary protection system ensures payments continue to your designated beneficiaries — spouse, children, or a trust. You set this up in your seller dashboard under the Beneficiary Center.",
        },
        {
          q: "Can I sell to multiple buyers?",
          a: "Each property can only have one active agreement at a time. However, you can list multiple properties simultaneously, each with their own agreements and income streams.",
        },
        {
          q: "What are the tax implications?",
          a: "Seller financing through installment sales can spread capital gains over the payment period rather than recognizing all gains in the year of sale. This can reduce your total tax bill. We strongly recommend consulting a tax professional for advice specific to your situation.",
        },
      ],
    },
    {
      title: "For Buyers",
      items: [
        {
          q: "Do I need good credit to buy on Keyloom?",
          a: "No. Since you're dealing directly with the seller (not a bank), there's no credit score minimum. Sellers evaluate your verified income, identity verification, platform trust score, and your offer terms. Many buyers who can't qualify for traditional mortgages successfully purchase on Keyloom.",
        },
        {
          q: "How much down payment do I need?",
          a: "Down payments are set by individual sellers and are negotiable. They typically range from 5-20% of the purchase price. Some sellers accept lower down payments for buyers with strong verification profiles.",
        },
        {
          q: "Do I own the property while making payments?",
          a: "The legal structure depends on the agreement type. In most Keyloom agreements, you get possession and equitable interest from day one — meaning you can live in, improve, and rent the property. Legal title transfers upon completion of all payments.",
        },
        {
          q: "Can I rent out the property?",
          a: "In most cases, yes. Many properties on Keyloom are investment-grade — duplexes, multi-family, or rental-suitable. Our financial analysis shows rental income potential for every listing. Check the specific agreement terms, as some sellers may include occupancy requirements.",
        },
        {
          q: "What happens if I want to pay off early?",
          a: "Early payoff terms are specified in your agreement. Many Keyloom agreements allow early payoff without penalty, but this is negotiated between buyer and seller during the agreement phase.",
        },
        {
          q: "How does the reputation score work?",
          a: "Your reputation score is built from five factors: on-time payment history, property maintenance, communication responsiveness, verification completeness, and reviews from sellers. A strong score helps you access better properties and builds seller trust.",
        },
      ],
    },
    {
      title: "Platform & Security",
      items: [
        {
          q: "How does verification work?",
          a: "Identity verification uses government ID checks. Income verification connects to your bank via Plaid to confirm income. Property verification confirms ownership, checks for liens, and validates tax status. All verifications are completed before transactions can proceed.",
        },
        {
          q: "How are payments processed?",
          a: "Payments are processed through our secure payment system, scheduled automatically according to the agreement terms. Sellers receive funds minus the 2.5% platform fee. Both parties can track all payments in their dashboards.",
        },
        {
          q: "Is my personal information secure?",
          a: "Yes. Keyloom uses industry-standard encryption for all data at rest and in transit. Verification data is processed through certified third-party providers (Plaid for income, Persona for identity) and we never store raw credentials. See our Privacy Policy for full details.",
        },
        {
          q: "What fees does Keyloom charge?",
          a: "Sellers pay 2.5% of each payment collected — deducted automatically, never upfront. Buyers pay nothing. There are no listing fees, signup fees, or hidden charges. See our Pricing page for details.",
        },
      ],
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/50 to-white" />
        <div className="absolute -top-24 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-24 left-0 -z-10 h-[300px] w-[300px] rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              Help Center
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Frequently Asked{" "}
              <span className="gradient-text">Questions</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Common questions about Keyloom, seller financing, and how the
              platform works.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-16">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-2xl font-bold">
                  <span className="gradient-text">{section.title}</span>
                </h2>
                <div className="mt-6 space-y-4">
                  {section.items.map((item) => (
                    <div key={item.q} className="rounded-2xl border border-primary/10 bg-white p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                      <h3 className="font-semibold">{item.q}</h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="relative overflow-hidden rounded-2xl p-8 text-center">
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary to-emerald-600" />
              <h2 className="text-xl font-bold text-white">Still Have Questions?</h2>
              <p className="mt-2 text-white/80">
                Our team is here to help. Reach out and we&apos;ll get back to you
                within 24 hours.
              </p>
              <div className="mt-6 flex justify-center gap-4">
                <Link
                  href="/contact"
                  className="rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-primary shadow-sm hover:bg-white/90 transition"
                >
                  Contact Us
                </Link>
                <Link
                  href="/seller-financing-guide"
                  className="btn-secondary rounded-xl px-6 py-3 text-sm border-white/20 text-white hover:bg-white/10"
                >
                  Read the Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
