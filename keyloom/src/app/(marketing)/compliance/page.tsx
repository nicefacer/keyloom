import Link from "next/link";

export default function Compliance() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 right-0 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-emerald-200/60 to-green-100/40 blur-3xl" />
          <div className="absolute -bottom-24 left-0 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-green-200/50 to-emerald-100/30 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center">
              <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
                Compliance
              </span>
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Compliance & <span className="gradient-text">Regulatory</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              How Keyloom operates within federal and state regulatory frameworks
              to protect every transaction on the platform.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="relative py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/50 to-white" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-16">
            {/* Overview */}
            <div>
              <h2 className="text-2xl font-bold">Regulatory Framework</h2>
              <div className="mt-4 space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  Seller financing is a well-established method of real estate
                  transfer, legal in all 50 US states. However, it operates within a
                  complex regulatory environment that includes federal consumer
                  protection laws, state-specific lending regulations, and real
                  estate transaction requirements.
                </p>
                <p>
                  Keyloom is designed to help both sellers and buyers operate within
                  these frameworks. Our platform incorporates compliance
                  considerations into the agreement building process, payment
                  tracking, and disclosure requirements.
                </p>
              </div>
            </div>

            {/* Federal Compliance */}
            <div>
              <h2 className="text-2xl font-bold">Federal Compliance</h2>
              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Dodd-Frank Act & SAFE Act",
                    desc: "The Dodd-Frank Act includes provisions that affect seller financing. Under the SAFE Act, sellers who finance more than a certain number of properties per year may need to comply with mortgage originator licensing requirements. Keyloom tracks transaction volume per seller and provides guidance on when licensing may be required.",
                    status: "Monitored",
                  },
                  {
                    title: "Truth in Lending Act (TILA)",
                    desc: "TILA requires certain disclosures when credit is extended to consumers. Keyloom's agreement builder incorporates required disclosure fields including APR, total cost of financing, payment schedule, and late fee terms to help sellers meet disclosure obligations.",
                    status: "Built-in",
                  },
                  {
                    title: "Equal Credit Opportunity Act (ECOA)",
                    desc: "ECOA prohibits discrimination in credit transactions. Keyloom's platform does not allow sellers to filter or discriminate based on protected characteristics. Buyer profiles show only verification status, trust scores, and financial capacity.",
                    status: "Enforced",
                  },
                  {
                    title: "Fair Housing Act",
                    desc: "The Fair Housing Act prohibits discrimination in housing transactions. All listings on Keyloom must comply with Fair Housing requirements. Our listing process includes Fair Housing compliance guidance and prohibits discriminatory language or criteria.",
                    status: "Enforced",
                  },
                  {
                    title: "Bank Secrecy Act / Anti-Money Laundering (BSA/AML)",
                    desc: "Keyloom implements identity verification and transaction monitoring to detect and prevent money laundering. Suspicious activity is flagged and reported in accordance with applicable regulations.",
                    status: "Active",
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-primary/10 bg-white p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-semibold">{item.title}</h3>
                      <span className="shrink-0 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* State Compliance */}
            <div>
              <h2 className="text-2xl font-bold">State-Level Compliance</h2>
              <div className="mt-4 space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  Seller financing regulations vary significantly by state. Key
                  areas of state-level variation include:
                </p>
              </div>
              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Usury Laws",
                    desc: "Most states cap the interest rate that can be charged on seller-financed transactions. Keyloom's agreement builder includes state-specific interest rate limits and warns users when proposed rates may exceed legal maximums.",
                  },
                  {
                    title: "Disclosure Requirements",
                    desc: "States require varying levels of property and financial disclosure. Our listing process includes state-specific disclosure checklists to help sellers meet local requirements.",
                  },
                  {
                    title: "Contract for Deed / Land Contract Regulations",
                    desc: "Some states have specific regulations governing land contracts, including recording requirements, buyer protections, and cancellation procedures. Keyloom's agreement templates account for these state-specific requirements.",
                  },
                  {
                    title: "Foreclosure & Default Procedures",
                    desc: "Default and remediation procedures vary by state — some require judicial processes, others allow non-judicial procedures. Our default engine follows state-specific timelines and notice requirements.",
                  },
                  {
                    title: "Property Transfer Tax",
                    desc: "Transfer taxes and recording fees vary by state and county. Keyloom provides estimates but users should verify with local authorities.",
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-primary/10 bg-white p-6">
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Data & Privacy Compliance */}
            <div>
              <h2 className="text-2xl font-bold">Data & Privacy Compliance</h2>
              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "SOC 2 Type II",
                    desc: "Our cloud infrastructure and data handling practices are audited annually for security, availability, processing integrity, confidentiality, and privacy.",
                  },
                  {
                    title: "CCPA (California Consumer Privacy Act)",
                    desc: "California residents have enhanced rights regarding their personal data. We comply with all CCPA requirements including right to know, right to delete, and right to opt-out. See our Privacy Policy for details.",
                  },
                  {
                    title: "Data Encryption",
                    desc: "All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Sensitive credentials are never stored in plaintext. Verification data is processed through certified third-party providers.",
                  },
                  {
                    title: "PCI DSS",
                    desc: "Payment processing is handled through PCI DSS compliant payment infrastructure. Keyloom does not store raw credit card numbers or bank account credentials.",
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-primary/10 bg-white p-6">
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* User Responsibilities */}
            <div>
              <h2 className="text-2xl font-bold">User Responsibilities</h2>
              <div className="mt-4 space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  While Keyloom builds compliance into the platform, users are
                  ultimately responsible for:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Consulting a real estate attorney before executing seller-financed agreements</li>
                  <li>Consulting a tax professional regarding installment sale tax treatment</li>
                  <li>Ensuring their property meets local building codes and habitability standards</li>
                  <li>Complying with local disclosure requirements beyond platform-provided checklists</li>
                  <li>Understanding their state&apos;s specific seller financing regulations</li>
                  <li>Maintaining required insurance coverage</li>
                </ul>
              </div>
              <div className="mt-6 rounded-2xl border border-yellow-200 bg-yellow-50 p-4">
                <p className="text-sm font-medium text-yellow-800">Disclaimer</p>
                <p className="mt-1 text-xs text-yellow-700">
                  The information on this page is for educational purposes only and
                  does not constitute legal, tax, or financial advice. Regulations
                  change, and state-specific requirements vary. Always consult
                  qualified professionals for advice specific to your situation and
                  jurisdiction.
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="rounded-2xl border border-primary/10 bg-white p-8 text-center">
              <h2 className="text-xl font-bold">Compliance Questions?</h2>
              <p className="mt-2 text-muted-foreground">
                Our compliance team is available to answer questions about how
                Keyloom handles regulatory requirements.
              </p>
              <div className="mt-6 flex justify-center gap-4">
                <Link
                  href="/contact"
                  className="btn-primary rounded-xl px-8 py-3.5 text-sm font-semibold shadow-sm hover:opacity-90 transition"
                >
                  Contact Compliance Team
                </Link>
                <Link
                  href="/privacy"
                  className="rounded-xl border border-primary/10 px-8 py-3.5 text-sm font-semibold hover:bg-muted transition"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
