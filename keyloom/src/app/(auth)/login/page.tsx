"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

const buyerStories = [
  {
    name: "Sarah Mitchell",
    role: "First-time Investor",
    quote:
      "I bought my first rental property through Keyloom with just $5,000 down. The seller-financing made it possible when banks said no. Now I earn $1,200/mo in passive income.",
    metric: "$1,200/mo passive income",
    avatar: "SM",
  },
  {
    name: "David Chen",
    role: "Portfolio Builder",
    quote:
      "In 18 months I've acquired 3 properties through Keyloom. The platform's trust system and escrow protection gave me confidence to invest remotely.",
    metric: "3 properties in 18 months",
    avatar: "DC",
  },
  {
    name: "Emily Rodriguez",
    role: "Retirement Planner",
    quote:
      "Keyloom connected me with a seller who offered amazing terms — 4.5% over 20 years. My tenants pay the mortgage and I keep the difference. Financial freedom is real.",
    metric: "4.5% seller-financed rate",
    avatar: "ER",
  },
];

const sellerStories = [
  {
    name: "Margaret Wilson",
    role: "Retired Educator",
    quote:
      "After retiring, I listed my duplex on Keyloom. Now I receive $2,400 monthly from the buyer — more reliable than any pension. Keyloom handles everything.",
    metric: "$2,400/mo retirement income",
    avatar: "MW",
  },
  {
    name: "Robert & Linda Park",
    role: "Estate Planners",
    quote:
      "We sold 2 properties through Keyloom with seller financing. The income stream goes directly to our family trust. Our grandchildren's future is secured.",
    metric: "2 properties funding family trust",
    avatar: "RP",
  },
  {
    name: "James Okafor",
    role: "Real Estate Investor",
    quote:
      "I converted 4 vacant properties into monthly income streams on Keyloom. The verified buyers and escrow system mean I sleep easy knowing payments are protected.",
    metric: "4 properties → steady income",
    avatar: "JO",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [isBuyer, setIsBuyer] = useState(true);

  const stories = isBuyer ? buyerStories : sellerStories;

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStoryIndex((prev) => (prev + 1) % stories.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [stories.length]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password");
      } else {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        const role = data?.role?.toLowerCase() || "buyer";
        router.push(`/dashboard/${role}`);
        router.refresh();
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const activeStory = stories[activeStoryIndex];

  return (
    <div className="flex min-h-screen">
      {/* Left column — Success stories */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-green-900">
        {/* Decorative elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 h-[600px] w-[600px] rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-green-400/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full bg-emerald-300/5 blur-2xl" />
        </div>

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Top — Logo + Toggle */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 shadow-lg">
                <span className="text-lg font-bold text-white">K</span>
              </div>
              <span className="text-xl font-bold text-white">Keyloom</span>
            </Link>

            {/* Buyer / Seller toggle */}
            <div className="mt-10 flex items-center gap-1 rounded-full bg-white/10 backdrop-blur-sm p-1 w-fit border border-white/10">
              <button
                onClick={() => {
                  setIsBuyer(true);
                  setActiveStoryIndex(0);
                }}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                  isBuyer
                    ? "bg-white text-emerald-900 shadow-lg"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Buyer Stories
              </button>
              <button
                onClick={() => {
                  setIsBuyer(false);
                  setActiveStoryIndex(0);
                }}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                  !isBuyer
                    ? "bg-white text-emerald-900 shadow-lg"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Seller Stories
              </button>
            </div>

            <h2 className="mt-8 text-3xl font-bold text-white leading-tight">
              {isBuyer
                ? "Real people building wealth through real estate"
                : "Turning properties into retirement income streams"}
            </h2>
            <p className="mt-3 text-emerald-200/80 text-lg">
              {isBuyer
                ? "See how buyers on Keyloom are creating financial freedom with seller-financed properties."
                : "Discover how sellers on Keyloom are securing their retirement with steady monthly payments."}
            </p>
          </div>

          {/* Center — Active Story Card */}
          <div className="my-8">
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-8 shadow-2xl transition-all duration-500">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-500 text-lg font-bold text-white shadow-lg shadow-emerald-500/20">
                  {activeStory.avatar}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {activeStory.name}
                  </h3>
                  <p className="text-sm text-emerald-300/80">
                    {activeStory.role}
                  </p>
                </div>
              </div>

              <blockquote className="text-white/90 text-base leading-relaxed italic">
                &ldquo;{activeStory.quote}&rdquo;
              </blockquote>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-400/20 px-4 py-2 border border-emerald-400/20">
                <svg
                  className="h-4 w-4 text-emerald-400"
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
                <span className="text-sm font-semibold text-emerald-300">
                  {activeStory.metric}
                </span>
              </div>
            </div>

            {/* Story indicators */}
            <div className="mt-6 flex gap-2">
              {stories.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveStoryIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeStoryIndex
                      ? "w-8 bg-emerald-400"
                      : "w-4 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Bottom — CTA */}
          <div className="rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/20">
                <svg
                  className="h-5 w-5 text-emerald-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-white font-medium text-sm">
                  Your story could be here soon
                </p>
                <p className="text-emerald-200/60 text-xs mt-0.5">
                  Join thousands building wealth through seller-financed real
                  estate
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right column — Login form */}
      <div className="flex w-full lg:w-1/2 items-center justify-center relative px-6 py-12">
        {/* Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-green-50" />
          <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-gradient-to-bl from-emerald-100/40 to-transparent blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-gradient-to-tr from-green-100/40 to-transparent blur-3xl" />
        </div>

        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="mb-8 flex items-center justify-center gap-2.5 lg:hidden">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-emerald-600 shadow-md shadow-primary/20">
                <span className="text-sm font-bold text-white">K</span>
              </div>
              <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-primary to-emerald-600 bg-clip-text text-transparent">
                Keyloom
              </span>
            </Link>
          </div>

          <div className="rounded-3xl border border-primary/10 bg-white/80 backdrop-blur-xl p-8 shadow-2xl shadow-primary/5">
            <div className="mb-6">
              <h1 className="text-2xl font-bold">Welcome back</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Sign in to continue building your future
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                  {error}
                </div>
              )}

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                  placeholder="Enter your password"
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-primary/20 text-primary focus:ring-primary/20"
                  />
                  <span className="text-muted-foreground">Remember me</span>
                </label>
                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-primary hover:text-emerald-700 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full rounded-xl py-3 text-sm"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>

            <div className="mt-6 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-primary/5" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white/80 px-3 text-muted-foreground">
                  or
                </span>
              </div>
            </div>

            <p className="mt-4 text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-primary hover:text-emerald-700 transition-colors"
              >
                Create one
              </Link>
            </p>
          </div>

          {/* Trust badges */}
          <div className="mt-6 flex items-center justify-center gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <svg
                className="h-3.5 w-3.5 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              256-bit SSL
            </span>
            <span className="flex items-center gap-1.5">
              <svg
                className="h-3.5 w-3.5 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              Escrow Protected
            </span>
            <span className="flex items-center gap-1.5">
              <svg
                className="h-3.5 w-3.5 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Verified Users
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
