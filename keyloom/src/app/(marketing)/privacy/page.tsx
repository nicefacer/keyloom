export default function PrivacyPolicy() {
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
                Privacy Policy
              </span>
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Your <span className="gradient-text">Privacy</span> Matters
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              How Keyloom collects, uses, and protects your personal information.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Last updated: January 15, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="relative py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/50 to-white" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-8">
            {/* Section 1 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">1. Introduction</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  Keyloom, Inc. (&quot;Keyloom,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates the
                  keyloom.xyz website and platform (the &quot;Service&quot;). This Privacy
                  Policy explains how we collect, use, disclose, and safeguard your
                  information when you use our Service.
                </p>
                <p>
                  By using the Service, you agree to the collection and use of
                  information in accordance with this policy. If you do not agree,
                  please do not access the Service.
                </p>
              </div>
            </div>

            {/* Section 2 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                2. Information We Collect
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <h3 className="font-semibold text-foreground">2.1 Information You Provide</h3>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li><strong>Account Information:</strong> Name, email address, phone number, password, and account role (seller or buyer).</li>
                  <li><strong>Profile Information:</strong> Avatar image, notification preferences, and any additional profile details you choose to share.</li>
                  <li><strong>Identity Verification:</strong> Government-issued ID information processed through our third-party verification provider (Persona). We store verification status, not raw ID images.</li>
                  <li><strong>Income Verification:</strong> Bank account information processed through Plaid. We receive income summaries and verification status, not raw bank credentials.</li>
                  <li><strong>Property Information:</strong> Property details, photos, financial terms, inspection reports, and disclosures you upload when creating listings.</li>
                  <li><strong>Transaction Data:</strong> Offers, agreements, payment records, and communications between users conducted through the platform.</li>
                  <li><strong>Beneficiary Information:</strong> Names, relationships, and contact information of designated beneficiaries.</li>
                </ul>

                <h3 className="font-semibold text-foreground">2.2 Information Collected Automatically</h3>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li><strong>Usage Data:</strong> Pages visited, features used, time spent, search queries, and interaction patterns.</li>
                  <li><strong>Device Data:</strong> IP address, browser type, operating system, device identifiers, and screen resolution.</li>
                  <li><strong>Cookies:</strong> Session cookies for authentication, preference cookies for settings, and analytics cookies for service improvement.</li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                3. How We Use Your Information
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>We use collected information to:</p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Operate and maintain the Service</li>
                  <li>Process transactions, including payments and agreements</li>
                  <li>Verify user identity and income for trust and safety</li>
                  <li>Match sellers with qualified buyers</li>
                  <li>Send transaction notifications, payment reminders, and account alerts</li>
                  <li>Provide customer support and respond to inquiries</li>
                  <li>Detect and prevent fraud, abuse, and security incidents</li>
                  <li>Improve the Service through analytics and user research</li>
                  <li>Comply with legal obligations and enforce our terms</li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                4. Information Sharing
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>We share information only in these circumstances:</p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li><strong>Between Transaction Parties:</strong> Sellers see buyer verification status, trust scores, and offer details. Buyers see property information and seller profiles. Both parties see shared agreement and payment data.</li>
                  <li><strong>Service Providers:</strong> We share data with third-party providers who perform services on our behalf — payment processing, identity verification (Persona), income verification (Plaid), e-signatures (DocuSign), email delivery, and hosting (cloud infrastructure).</li>
                  <li><strong>Legal Requirements:</strong> We may disclose information if required by law, subpoena, court order, or government regulation.</li>
                  <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, user data may be transferred as part of the transaction.</li>
                  <li><strong>With Your Consent:</strong> We may share information for any other purpose with your explicit consent.</li>
                </ul>
                <p>
                  We do not sell your personal information to third parties. We do
                  not share your information with advertisers.
                </p>
              </div>
            </div>

            {/* Section 5 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">5. Data Security</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  We implement industry-standard security measures to protect your
                  information:
                </p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Encryption in transit (TLS 1.3) and at rest (AES-256)</li>
                  <li>Hashed and salted password storage (bcrypt)</li>
                  <li>Role-based access controls for internal staff</li>
                  <li>Regular security audits and vulnerability assessments</li>
                  <li>SOC 2 Type II compliance for our cloud infrastructure</li>
                </ul>
                <p>
                  No system is 100% secure. While we strive to protect your data,
                  we cannot guarantee absolute security and encourage you to use
                  strong, unique passwords.
                </p>
              </div>
            </div>

            {/* Section 6 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">6. Data Retention</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  We retain your information for as long as your account is active
                  or as needed to provide the Service. Transaction records are
                  retained for 7 years after agreement completion for legal and tax
                  compliance purposes. You may request account deletion at any time
                  — we will delete your account data within 30 days, subject to
                  legal retention requirements.
                </p>
              </div>
            </div>

            {/* Section 7 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">7. Your Rights</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>Depending on your jurisdiction, you may have the right to:</p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
                  <li><strong>Correction:</strong> Request correction of inaccurate personal data</li>
                  <li><strong>Deletion:</strong> Request deletion of your personal data</li>
                  <li><strong>Portability:</strong> Request a machine-readable copy of your data</li>
                  <li><strong>Opt-out:</strong> Opt out of marketing communications at any time</li>
                  <li><strong>Restrict Processing:</strong> Request that we limit how we use your data</li>
                </ul>
                <p>
                  To exercise any of these rights, contact us at privacy@keyloom.xyz.
                  We will respond within 30 days.
                </p>
              </div>
            </div>

            {/* Section 8 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                8. California Residents (CCPA)
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  California residents have additional rights under the California
                  Consumer Privacy Act (CCPA), including the right to know what
                  personal information we collect, the right to delete, and the
                  right to opt-out of the sale of personal information. As stated
                  above, we do not sell personal information.
                </p>
              </div>
            </div>

            {/* Section 9 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                9. Children&apos;s Privacy
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  The Service is not intended for individuals under 18 years of age.
                  We do not knowingly collect personal information from children
                  under 18. If we learn we have collected such information, we will
                  take steps to delete it promptly.
                </p>
              </div>
            </div>

            {/* Section 10 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                10. Changes to This Policy
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  We may update this Privacy Policy from time to time. We will
                  notify you of material changes by posting the updated policy on
                  the Service and updating the &quot;Last updated&quot; date. Your continued
                  use of the Service after changes constitutes acceptance of the
                  updated policy.
                </p>
              </div>
            </div>

            {/* Section 11 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">11. Contact Us</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  If you have questions about this Privacy Policy, contact us at:
                </p>
                <p>
                  Keyloom, Inc.<br />
                  Email: privacy@keyloom.xyz<br />
                  Austin, TX, United States
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
