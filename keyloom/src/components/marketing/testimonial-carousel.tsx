"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";

const testimonials = [
  {
    name: "Margaret Wilson",
    role: "Seller · Retired Educator",
    quote:
      "After 30 years of teaching, my pension wasn't enough. I listed my duplex on Keyloom and now receive $2,400 monthly — more reliable than any investment I've tried.",
    metric: "$2,400/mo",
    metricLabel: "retirement income",
    avatar: "MW",
  },
  {
    name: "Sarah Mitchell",
    role: "Buyer · First-time Investor",
    quote:
      "Banks said no because I'm self-employed. Keyloom connected me with a seller who believed in my income history. I bought my first rental property with just $5,000 down.",
    metric: "$5,000",
    metricLabel: "down payment",
    avatar: "SM",
  },
  {
    name: "Robert Park",
    role: "Seller · Estate Planner",
    quote:
      "We sold two properties through Keyloom with seller financing. The income stream funds our family trust. Our grandchildren's college education is now secured.",
    metric: "2 properties",
    metricLabel: "funding family trust",
    avatar: "RP",
  },
  {
    name: "David Chen",
    role: "Buyer · Portfolio Builder",
    quote:
      "In 18 months I've acquired 3 rental properties through Keyloom. The verification system gave me confidence to invest remotely. Each property cash-flows positive from day one.",
    metric: "3 properties",
    metricLabel: "in 18 months",
    avatar: "DC",
  },
  {
    name: "James Okafor",
    role: "Seller · Real Estate Investor",
    quote:
      "I converted 4 vacant properties into monthly income streams. The escrow protection and verified buyers mean I sleep easy. Best decision I ever made.",
    metric: "4 properties",
    metricLabel: "now earning income",
    avatar: "JO",
  },
  {
    name: "Emily Rodriguez",
    role: "Buyer · Retirement Planner",
    quote:
      "Keyloom connected me with a seller offering 4.5% over 20 years. My tenants pay the mortgage and I keep the difference. Financial freedom is very real.",
    metric: "4.5%",
    metricLabel: "seller-financed rate",
    avatar: "ER",
  },
  {
    name: "Linda & Thomas Hayes",
    role: "Sellers · Downsizing Couple",
    quote:
      "We downsized from our family home and listed it on Keyloom. Now we travel full-time while our buyer's monthly payment funds our adventures. Win-win.",
    metric: "$3,100/mo",
    metricLabel: "funding travel",
    avatar: "LH",
  },
  {
    name: "Michael Torres",
    role: "Buyer · Veteran",
    quote:
      "As a veteran, traditional lending was complicated. Keyloom's seller financing was straightforward — I now own a beautiful 3-bedroom home with terms that work for me.",
    metric: "3-bed home",
    metricLabel: "owned outright",
    avatar: "MT",
  },
];

export function TestimonialCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const animationRef = useRef<number | null>(null);
  const scrollSpeedRef = useRef(0.5);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    function animate() {
      if (!isPaused && container) {
        container.scrollLeft += scrollSpeedRef.current;
        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0;
        }
      }
      animationRef.current = requestAnimationFrame(animate);
    }

    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPaused]);

  return (
    <section className="py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Success Stories
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
            Real People, Real Results
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Hear from buyers and sellers who are building wealth through
            Keyloom
          </p>
        </div>
      </div>

      <div
        ref={scrollRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="flex gap-6 overflow-x-hidden px-6 cursor-pointer"
        style={{ scrollBehavior: "auto" }}
      >
        {/* Duplicate testimonials for infinite scroll effect */}
        {[...testimonials, ...testimonials].map((t, i) => (
          <Link
            key={`${t.name}-${i}`}
            href="/testimonials"
            className="group w-[380px] shrink-0 rounded-2xl border border-primary/10 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-primary/20 hover:-translate-y-1"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-emerald-600 text-sm font-bold text-white shadow-md shadow-primary/20">
                {t.avatar}
              </div>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
              &ldquo;{t.quote}&rdquo;
            </p>

            <div className="mt-4 flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5">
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
                  {t.metric}{" "}
                  <span className="font-normal text-emerald-600">
                    {t.metricLabel}
                  </span>
                </span>
              </div>

              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <svg
                    key={j}
                    className="h-3.5 w-3.5 text-amber-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-10 text-center">
        <Link
          href="/testimonials"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-emerald-700 transition-colors group"
        >
          Read all success stories
          <svg
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}
