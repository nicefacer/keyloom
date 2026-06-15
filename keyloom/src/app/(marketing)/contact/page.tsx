import Link from "next/link";

export default function Contact() {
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
                Get in Touch
              </span>
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="gradient-text">Contact</span> Us
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Have a question, need support, or want to partner with us? We&apos;d
              love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-12 lg:grid-cols-5">
              {/* Contact Info */}
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h2 className="text-lg font-bold">
                    Get in <span className="gradient-text">Touch</span>
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    We typically respond within 24 hours on business days.
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold">General Inquiries</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      hello@keyloom.xyz
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Seller Support</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      sellers@keyloom.xyz
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      For listing help, payment questions, and agreement support
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Buyer Support</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      buyers@keyloom.xyz
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      For property questions, verification help, and payment issues
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Partnerships & Press</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      partnerships@keyloom.xyz
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Legal & Compliance</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      legal@keyloom.xyz
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-primary/10 bg-white p-4 transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                  <h3 className="text-sm font-semibold">Office</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Keyloom, Inc.<br />
                    Austin, TX<br />
                    United States
                  </p>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-3">
                <div className="rounded-2xl border border-primary/10 bg-white p-8 shadow-xl shadow-primary/5">
                  <h2 className="text-lg font-bold">
                    Send Us a <span className="gradient-text">Message</span>
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Fill out the form below and we&apos;ll get back to you.
                  </p>
                  <form className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-sm font-medium">
                          First Name
                        </label>
                        <input
                          type="text"
                          className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                          placeholder="Jane"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-sm font-medium">
                          Last Name
                        </label>
                        <input
                          type="text"
                          className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                          placeholder="Smith"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">
                        Email
                      </label>
                      <input
                        type="email"
                        className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                        placeholder="jane@example.com"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">
                        I am a...
                      </label>
                      <select className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-primary/30 focus:ring-2 focus:ring-primary/20">
                        <option value="">Select one</option>
                        <option value="seller">Homeowner / Seller</option>
                        <option value="buyer">Buyer</option>
                        <option value="agent">Real Estate Professional</option>
                        <option value="investor">Investor</option>
                        <option value="press">Press / Media</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">
                        Subject
                      </label>
                      <input
                        type="text"
                        className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                        placeholder="How can we help?"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">
                        Message
                      </label>
                      <textarea
                        rows={5}
                        className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                        placeholder="Tell us more..."
                      />
                    </div>
                    <button
                      type="button"
                      className="btn-primary rounded-xl px-8 py-3.5 text-sm"
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="relative py-16">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/50 to-white" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-lg font-bold">
              Looking for Something <span className="gradient-text">Specific</span>?
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/faq" className="btn-secondary rounded-xl px-6 py-3 text-sm">
                FAQ
              </Link>
              <Link href="/how-it-works" className="btn-secondary rounded-xl px-6 py-3 text-sm">
                How It Works
              </Link>
              <Link href="/pricing" className="btn-secondary rounded-xl px-6 py-3 text-sm">
                Pricing
              </Link>
              <Link href="/seller-financing-guide" className="btn-secondary rounded-xl px-6 py-3 text-sm">
                Seller Financing Guide
              </Link>
              <Link href="/careers" className="btn-secondary rounded-xl px-6 py-3 text-sm">
                Careers
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
