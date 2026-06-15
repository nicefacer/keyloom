export default function TermsOfService() {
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
                Terms of Service
              </span>
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Terms of <span className="gradient-text">Service</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              The rules and guidelines that govern your use of the Keyloom platform.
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
              <h2 className="text-xl font-bold text-foreground">1. Agreement to Terms</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  By accessing or using the Keyloom platform (&quot;Service&quot;), operated
                  by Keyloom, Inc. (&quot;Keyloom,&quot; &quot;we,&quot; &quot;us&quot;), you agree to be bound
                  by these Terms of Service (&quot;Terms&quot;). If you do not agree to these
                  Terms, do not use the Service.
                </p>
                <p>
                  You must be at least 18 years old and legally capable of entering
                  into binding contracts to use this Service.
                </p>
              </div>
            </div>

            {/* Section 2 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                2. Description of Service
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  Keyloom is a marketplace platform that facilitates seller-financed
                  real estate transactions between property owners (&quot;Sellers&quot;) and
                  property buyers (&quot;Buyers&quot;). The Service includes property listings,
                  buyer-seller matching, communication tools, agreement building,
                  e-signature facilitation, payment scheduling, and related features.
                </p>
                <p>
                  <strong className="text-foreground">Important:</strong> Keyloom is
                  a technology platform, not a real estate brokerage, lender,
                  financial advisor, or law firm. We do not provide legal, tax,
                  financial, or real estate advice. Users are responsible for
                  consulting qualified professionals for their specific situations.
                </p>
              </div>
            </div>

            {/* Section 3 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">3. User Accounts</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <h3 className="font-semibold text-foreground">3.1 Registration</h3>
                <p>
                  To use certain features of the Service, you must create an account.
                  You agree to provide accurate, complete, and current information
                  during registration and to update such information to keep it
                  accurate. You are responsible for safeguarding your password and
                  for all activities under your account.
                </p>
                <h3 className="font-semibold text-foreground">3.2 Account Types</h3>
                <p>
                  Users register as either Sellers or Buyers. Each account type has
                  access to different features and dashboards. Account type can be
                  changed by contacting support.
                </p>
                <h3 className="font-semibold text-foreground">3.3 Verification</h3>
                <p>
                  Certain actions (making offers, accepting offers, executing
                  agreements) require identity and/or income verification. You
                  consent to these verification processes as a condition of using
                  those features. Verification is processed by third-party providers
                  subject to their own terms and privacy policies.
                </p>
              </div>
            </div>

            {/* Section 4 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                4. Seller Obligations
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>As a Seller, you represent and warrant that:</p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>You have legal authority to sell the listed property</li>
                  <li>All property information you provide is accurate and complete</li>
                  <li>The property has no undisclosed liens, encumbrances, or material defects</li>
                  <li>You will comply with all applicable disclosure requirements in your jurisdiction</li>
                  <li>You will honor the terms of any agreements executed through the platform</li>
                  <li>You have obtained or will obtain all necessary approvals (e.g., from mortgage holders, HOAs) before completing a seller-financed transaction</li>
                </ul>
              </div>
            </div>

            {/* Section 5 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                5. Buyer Obligations
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>As a Buyer, you represent and warrant that:</p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>All information you provide, including verification data, is accurate</li>
                  <li>You have the financial capacity to meet the payment obligations you agree to</li>
                  <li>You will make payments on time according to agreement terms</li>
                  <li>You will maintain the property in accordance with agreement obligations</li>
                  <li>You will maintain required insurance as specified in your agreement</li>
                </ul>
              </div>
            </div>

            {/* Section 6 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                6. Agreements & Transactions
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  Agreements executed through the platform are contracts between
                  Sellers and Buyers. Keyloom facilitates the creation and execution
                  of these agreements but is not a party to them. The terms, rights,
                  and obligations of each agreement are between the Seller and Buyer.
                </p>
                <p>
                  Keyloom provides agreement templates and tools but does not
                  guarantee the legal enforceability of any agreement. Users are
                  strongly encouraged to have agreements reviewed by a qualified
                  attorney in their jurisdiction before signing.
                </p>
              </div>
            </div>

            {/* Section 7 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">7. Fees & Payments</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <h3 className="font-semibold text-foreground">7.1 Platform Fees</h3>
                <p>
                  Keyloom charges Sellers a platform fee of 2.5% of each payment
                  collected through the Service. This fee is deducted automatically
                  before disbursement to the Seller. Buyer accounts are free.
                </p>
                <h3 className="font-semibold text-foreground">7.2 Payment Processing</h3>
                <p>
                  Payments between Buyers and Sellers are processed through our
                  payment infrastructure. Keyloom is not responsible for bank
                  processing delays, returned payments due to insufficient funds,
                  or disputes between financial institutions.
                </p>
                <h3 className="font-semibold text-foreground">7.3 Late Fees</h3>
                <p>
                  Late fees, grace periods, and default procedures are governed by
                  individual agreements between Sellers and Buyers, within the limits
                  set by applicable law. Keyloom facilitates enforcement but does
                  not set these terms.
                </p>
              </div>
            </div>

            {/* Section 8 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                8. Prohibited Conduct
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>You agree not to:</p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Provide false or misleading information in listings, offers, or verification</li>
                  <li>Use the Service for money laundering or other illegal financial activity</li>
                  <li>Circumvent the platform to avoid fees or verification requirements</li>
                  <li>Harass, threaten, or abuse other users</li>
                  <li>Attempt to gain unauthorized access to the Service or other accounts</li>
                  <li>Use automated tools to scrape, crawl, or extract data from the Service</li>
                  <li>List properties you do not own or have authority to sell</li>
                  <li>Interfere with the proper functioning of the Service</li>
                </ul>
              </div>
            </div>

            {/* Section 9 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                9. Intellectual Property
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  The Service, including its design, features, and content (excluding
                  user-generated content), is owned by Keyloom and protected by
                  copyright, trademark, and other intellectual property laws. You
                  may not copy, modify, or distribute any part of the Service without
                  our written permission.
                </p>
                <p>
                  You retain ownership of content you upload (property photos,
                  documents, etc.) but grant Keyloom a non-exclusive license to
                  display and use such content in connection with the Service.
                </p>
              </div>
            </div>

            {/* Section 10 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                10. Limitation of Liability
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW, KEYLOOM SHALL NOT BE
                  LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR
                  PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, ARISING
                  OUT OF OR RELATED TO YOUR USE OF THE SERVICE.
                </p>
                <p>
                  Keyloom&apos;s total aggregate liability for any claims arising from
                  or related to the Service shall not exceed the total fees paid
                  by you to Keyloom in the twelve (12) months preceding the claim.
                </p>
                <p>
                  Keyloom is not liable for: the actions or omissions of any user;
                  the accuracy of property listings or user information; the
                  enforceability of agreements between users; payment defaults by
                  Buyers; or property conditions.
                </p>
              </div>
            </div>

            {/* Section 11 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                11. Dispute Resolution
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  Disputes between Sellers and Buyers regarding agreements,
                  properties, or payments should be resolved between the parties
                  in accordance with their agreement terms and applicable law.
                  Keyloom may facilitate communication but is not an arbitrator.
                </p>
                <p>
                  Any dispute between you and Keyloom shall be resolved through
                  binding arbitration in Austin, Texas, under the rules of the
                  American Arbitration Association, except that either party may
                  seek injunctive relief in court.
                </p>
              </div>
            </div>

            {/* Section 12 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">12. Termination</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  You may close your account at any time by contacting support.
                  Keyloom may suspend or terminate your account for violation of
                  these Terms, fraudulent activity, or other conduct harmful to
                  the platform or other users.
                </p>
                <p>
                  Termination of your account does not affect existing agreements
                  between Sellers and Buyers, which survive independently of
                  platform access.
                </p>
              </div>
            </div>

            {/* Section 13 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                13. Changes to Terms
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  We may modify these Terms at any time. Material changes will be
                  communicated through the Service or via email. Your continued use
                  of the Service after changes take effect constitutes acceptance of
                  the modified Terms.
                </p>
              </div>
            </div>

            {/* Section 14 */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">14. Contact</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  Questions about these Terms should be directed to:
                </p>
                <p>
                  Keyloom, Inc.<br />
                  Email: legal@keyloom.xyz<br />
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
