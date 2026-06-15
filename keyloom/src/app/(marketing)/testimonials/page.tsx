import Link from "next/link";
import { prisma } from "@/lib/prisma";

const defaultTestimonials = [
  {
    name: "Margaret Wilson",
    role: "Seller",
    title: "Teaching Led Me to Keyloom — Now My Home Teaches Me About Retirement",
    quote:
      "After 30 years of teaching, my pension wasn't enough. I listed my duplex on Keyloom and now receive $2,400 monthly from the buyer — more reliable than any investment I've tried. The verification process gave me confidence that my buyer was trustworthy, and the escrow system means I never worry about late payments.",
    metric: "$2,400/mo retirement income",
    avatar: "MW",
  },
  {
    name: "Sarah Mitchell",
    role: "Buyer",
    title: "Self-Employed and Told No — Until Keyloom Said Yes",
    quote:
      "Banks said no because I'm self-employed. Keyloom connected me with a seller who believed in my income history rather than a credit score. I bought my first rental property with just $5,000 down. The financial analysis tools helped me understand exactly what I was getting into. Now I earn $1,200/mo in passive income from that single property.",
    metric: "$1,200/mo passive income",
    avatar: "SM",
  },
  {
    name: "Robert & Linda Park",
    role: "Seller",
    title: "Our Legacy Is Secure — Thanks to Seller Financing",
    quote:
      "We sold two properties through Keyloom with seller financing. The income stream goes directly to our family trust, securing our grandchildren's education. The beneficiary protection feature means that even if something happens to us, the payments continue to our trust. That peace of mind is priceless.",
    metric: "2 properties funding family trust",
    avatar: "RP",
  },
  {
    name: "David Chen",
    role: "Buyer",
    title: "From Zero to Three Properties in 18 Months",
    quote:
      "In 18 months I've acquired 3 rental properties through Keyloom, all cash-flow positive from day one. The platform's trust system and verification gave me confidence to invest remotely in markets I'd never visited. The financial analysis on each listing made it easy to evaluate deals quickly.",
    metric: "3 properties in 18 months",
    avatar: "DC",
  },
  {
    name: "James Okafor",
    role: "Seller",
    title: "Four Vacant Properties Became Four Income Streams",
    quote:
      "I had 4 vacant properties costing me money in taxes and maintenance. Keyloom helped me convert them all into monthly income streams within 6 months. The verified buyers and escrow system mean I sleep easy knowing payments are protected. My accountant loves the installment sale tax advantages too.",
    metric: "4 properties → steady income",
    avatar: "JO",
  },
  {
    name: "Emily Rodriguez",
    role: "Buyer",
    title: "Financial Freedom Through Smart Seller Financing",
    quote:
      "Keyloom connected me with a seller who offered amazing terms — 4.5% over 20 years, well below bank rates. My tenants pay the monthly payment and I keep the difference. The property was cash-flow positive from month one. Financial freedom isn't a dream anymore, it's my reality.",
    metric: "4.5% seller-financed rate",
    avatar: "ER",
  },
  {
    name: "Linda & Thomas Hayes",
    role: "Seller",
    title: "We Downsized Our Home but Upsized Our Life",
    quote:
      "After the kids left, our 4-bedroom home was too big. We listed it on Keyloom, sold it with seller financing, and now travel the world full-time. The buyer's monthly payment of $3,100 funds our adventures. We still own the note, so it's like having a portable pension that follows us wherever we go.",
    metric: "$3,100/mo funding travel",
    avatar: "LH",
  },
  {
    name: "Michael Torres",
    role: "Buyer",
    title: "A Veteran's Path to Home Ownership",
    quote:
      "As a veteran, traditional lending was complicated with my deployment history. Keyloom's seller financing was straightforward — the seller looked at my character and my income, not just a credit file. I now own a beautiful 3-bedroom home with terms that actually work for my family.",
    metric: "3-bed home owned",
    avatar: "MT",
  },
];

export default async function TestimonialsPage() {
  const publishedStories = await prisma.successStory.findMany({
    where: { status: { in: ["APPROVED", "FEATURED"] } },
    include: { user: { select: { name: true, role: true } } },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-green-50" />
          <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-gradient-to-bl from-emerald-100/40 to-transparent blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-green-100/40 to-transparent blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              Real Success Stories
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl leading-[1.1]">
              People Like You Are{" "}
              <span className="gradient-text">Building Wealth</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Read the stories of buyers and sellers who are transforming their
              financial future through Keyloom&apos;s seller-financed
              marketplace.
            </p>
          </div>
        </div>
      </section>

      {/* Community Stories from DB */}
      {publishedStories.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold">
              Latest Community Stories
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {publishedStories.map((story) => (
                <div
                  key={story.id}
                  className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm card-hover"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-emerald-600 text-sm font-bold text-white shadow-md shadow-primary/20">
                      {(story.user.name || "U")
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .substring(0, 2)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">
                        {story.user.name}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {story.user.role.toLowerCase()}
                      </p>
                    </div>
                    {story.status === "FEATURED" && (
                      <span className="ml-auto rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-600">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold mb-2">
                    {story.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
                    {story.content}
                  </p>
                  {story.metric && (
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5">
                      <svg
                        className="h-3.5 w-3.5 text-emerald-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                        />
                      </svg>
                      <span className="text-xs font-semibold text-emerald-700">
                        {story.metric}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Default Testimonials */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {publishedStories.length > 0 && (
            <h2 className="mb-8 text-2xl font-bold">Featured Testimonials</h2>
          )}
          <div className="grid gap-8 md:grid-cols-2">
            {defaultTestimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-3xl border border-primary/10 bg-white p-8 shadow-sm card-hover"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-emerald-600 text-lg font-bold text-white shadow-lg shadow-primary/20">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <svg
                        key={j}
                        className="h-4 w-4 text-amber-400"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                </div>

                <h3 className="text-lg font-semibold mb-3">{t.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2">
                  <svg
                    className="h-4 w-4 text-emerald-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                  <span className="text-sm font-semibold text-emerald-700">
                    {t.metric}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Share Your Story CTA */}
      <section className="relative py-24 sm:py-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Your Story Could Be Next
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">
            Join Keyloom today and start building your own success story.
            Share your journey and inspire others.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="rounded-2xl bg-white px-8 py-4 text-base font-semibold text-emerald-700 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300"
            >
              Get Started Free
            </Link>
            <Link
              href="/login"
              className="rounded-2xl border-2 border-white/30 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              Sign In to Share Your Story
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
