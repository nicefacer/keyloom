import Link from "next/link";

export default function Careers() {
  const openings = [
    {
      title: "Senior Full-Stack Engineer",
      team: "Engineering",
      location: "Remote (US)",
      type: "Full-time",
      desc: "Build and scale our marketplace platform — Next.js, TypeScript, PostgreSQL, and real-time payment infrastructure. You'll own features end-to-end, from database schema to production deployment.",
    },
    {
      title: "Product Designer",
      team: "Design",
      location: "Remote (US)",
      type: "Full-time",
      desc: "Design intuitive interfaces for complex financial transactions. You'll create experiences that make seller financing accessible to homeowners in their 60s and first-time buyers alike.",
    },
    {
      title: "Trust & Safety Lead",
      team: "Operations",
      location: "Remote (US)",
      type: "Full-time",
      desc: "Build and operate our verification, fraud detection, and compliance systems. You'll work across identity verification, income validation, and property verification to keep every transaction safe.",
    },
    {
      title: "Growth Marketer",
      team: "Marketing",
      location: "Remote (US)",
      type: "Full-time",
      desc: "Acquire and activate homeowners and buyers across digital channels. You'll own paid acquisition, content strategy, SEO, and conversion optimization for both sides of our marketplace.",
    },
    {
      title: "Real Estate Operations Manager",
      team: "Operations",
      location: "Austin, TX or Remote",
      type: "Full-time",
      desc: "Manage the operational side of seller-financed transactions — agreement review, state compliance, default resolution, and seller/buyer support escalations. Real estate or legal background required.",
    },
  ];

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
                Join Our Team
              </span>
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
              Build the <span className="gradient-text">Future</span> of Real Estate
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Join Keyloom and help create a fairer real estate market — one where
              retirement income and home ownership are accessible to everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Why Join */}
      <section className="relative py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/50 to-white" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold">
              Why Join <span className="gradient-text">Keyloom</span>
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Meaningful Impact",
                  desc: "Every feature you build directly helps retirees earn income and buyers achieve ownership. This isn't another SaaS dashboard — it changes people's financial lives.",
                },
                {
                  title: "Early Stage, Big Opportunity",
                  desc: "We're early. Your decisions shape the product, the culture, and the company. Significant equity participation for early team members.",
                },
                {
                  title: "Remote-First",
                  desc: "Work from anywhere in the US. Async-first communication with focused deep work time. We measure output, not hours online.",
                },
                {
                  title: "Competitive Compensation",
                  desc: "Market-rate salary plus meaningful equity. Full benefits including health, dental, vision, and 401(k). Unlimited PTO that we actually encourage you to use.",
                },
                {
                  title: "Technical Excellence",
                  desc: "Modern stack (Next.js, TypeScript, PostgreSQL, Prisma). High engineering standards. Automated testing, CI/CD, and infrastructure-as-code from day one.",
                },
                {
                  title: "Two-Sided Marketplace Challenge",
                  desc: "Marketplace products are some of the hardest and most rewarding to build. You'll tackle trust, matching, payments, compliance, and growth — all at once.",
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
                  <h3 className="font-semibold text-sm">{item.title}</h3>
                  <p className="mt-1.5 text-xs text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold">
              Open <span className="gradient-text">Positions</span>
            </h2>
            <p className="mt-2 text-muted-foreground">
              {openings.length} roles currently open. All positions include equity.
            </p>
            <div className="mt-8 space-y-4">
              {openings.map((job) => (
                <div
                  key={job.title}
                  className="group rounded-2xl border border-primary/10 bg-white p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold">{job.title}</h3>
                      <div className="mt-1 flex flex-wrap gap-2">
                        <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-2.5 py-0.5 text-xs font-medium text-primary">
                          {job.team}
                        </span>
                        <span className="inline-flex items-center rounded-full border border-primary/10 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                          {job.location}
                        </span>
                        <span className="inline-flex items-center rounded-full border border-primary/10 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                          {job.type}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{job.desc}</p>
                  <div className="mt-4">
                    <Link
                      href="/contact"
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      Apply Now &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* General Application CTA */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <div className="mx-auto max-w-2xl">
            <div className="rounded-2xl bg-gradient-to-br from-emerald-600 to-green-700 p-8 text-center text-white shadow-xl shadow-green-900/20">
              <h2 className="text-2xl font-bold">Don&apos;t See Your Role?</h2>
              <p className="mt-4 text-emerald-100">
                We&apos;re always looking for exceptional people. Send us a general
                application and tell us how you&apos;d contribute to Keyloom&apos;s mission.
              </p>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-emerald-700 shadow-sm transition hover:bg-emerald-50"
                >
                  Send General Application
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
