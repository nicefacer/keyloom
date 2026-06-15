"use client";

import { useState } from "react";
import { subscribeToPlan, cancelSubscription } from "@/lib/actions/subscription";

type SubscriptionData = {
  id: string;
  tier: string;
  status: string;
  monthlyPrice: number;
  startDate: string;
  endDate: string | null;
  cancelledAt: string | null;
};

const plans = [
  {
    tier: "FREE",
    name: "Starter",
    price: 0,
    description: "Get started with the basics",
    features: [
      "List up to 1 property",
      "Basic buyer/seller matching",
      "Standard messaging",
      "Community access",
      "Basic transaction history",
    ],
    notIncluded: [
      "Priority support",
      "Advanced analytics",
      "Bulk property import",
      "API access",
    ],
  },
  {
    tier: "PRO",
    name: "Professional",
    price: 29,
    description: "For serious investors and sellers",
    popular: true,
    features: [
      "List up to 10 properties",
      "Smart buyer/seller matching",
      "Priority messaging",
      "Advanced analytics dashboard",
      "Document vault (5GB)",
      "Priority support",
      "Escrow management tools",
      "Custom agreement templates",
    ],
    notIncluded: [
      "Unlimited listings",
      "API access",
    ],
  },
  {
    tier: "ENTERPRISE",
    name: "Enterprise",
    price: 99,
    description: "Unlimited access for power users",
    features: [
      "Unlimited property listings",
      "AI-powered matching engine",
      "Dedicated account manager",
      "Advanced analytics + reports",
      "Document vault (50GB)",
      "24/7 priority support",
      "Full escrow management",
      "Custom agreement templates",
      "Bulk property import",
      "API access",
    ],
    notIncluded: [],
  },
];

export function SubscriptionPlans({
  userId,
  subscription,
  walletBalance,
  role,
}: {
  userId: string;
  subscription: SubscriptionData;
  walletBalance: number;
  role: "buyer" | "seller";
}) {
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubscribe(tier: string) {
    setLoading(tier);
    setError("");
    setSuccess("");
    try {
      const result = await subscribeToPlan(userId, tier);
      if (!result.success) {
        setError(result.error || "Failed to subscribe");
      } else {
        setSuccess(`Successfully ${tier === "FREE" ? "downgraded to" : "upgraded to"} ${tier} plan!`);
        setTimeout(() => setSuccess(""), 4000);
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(null);
    }
  }

  async function handleCancel() {
    setLoading("cancel");
    setError("");
    setSuccess("");
    try {
      const result = await cancelSubscription(userId);
      if (!result.success) {
        setError(result.error || "Failed to cancel");
      } else {
        setSuccess("Subscription cancelled. You'll retain access until the end of your billing period.");
        setTimeout(() => setSuccess(""), 5000);
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Subscription Plans</h1>
        <p className="text-muted-foreground">
          Choose the plan that fits your needs
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}
      {success && (
        <div className="mb-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {success}
        </div>
      )}

      {/* Current Plan Info */}
      <div className="mb-8 rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/5 to-emerald-50/50 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Current Plan</p>
            <p className="text-xl font-bold">
              {plans.find((p) => p.tier === subscription.tier)?.name || subscription.tier}
              <span
                className={`ml-3 inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  subscription.status === "ACTIVE"
                    ? "bg-emerald-50 text-emerald-700"
                    : subscription.status === "CANCELLED"
                    ? "bg-red-50 text-red-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {subscription.status}
              </span>
            </p>
            {subscription.endDate && (
              <p className="mt-1 text-xs text-muted-foreground">
                {subscription.status === "CANCELLED"
                  ? "Access until "
                  : "Renews "}
                {new Date(subscription.endDate).toLocaleDateString()}
              </p>
            )}
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Wallet Balance</p>
            <p className="text-lg font-bold">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
              }).format(walletBalance)}
            </p>
          </div>
        </div>
      </div>

      {/* Plan Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const isCurrent = subscription.tier === plan.tier && subscription.status === "ACTIVE";
          const isDowngrade =
            (subscription.tier === "ENTERPRISE" && plan.tier !== "ENTERPRISE") ||
            (subscription.tier === "PRO" && plan.tier === "FREE");

          return (
            <div
              key={plan.tier}
              className={`relative rounded-2xl border-2 p-8 transition-all duration-300 ${
                plan.popular
                  ? "border-primary shadow-xl shadow-primary/10"
                  : isCurrent
                  ? "border-primary/30 bg-primary/[0.02]"
                  : "border-primary/10 hover:border-primary/20 hover:shadow-lg"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-gradient-to-r from-primary to-emerald-600 px-4 py-1 text-xs font-semibold text-white shadow-lg shadow-primary/20">
                    Most Popular
                  </span>
                </div>
              )}

              {isCurrent && (
                <div className="absolute -top-3 right-4">
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Current Plan
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-bold">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {plan.description}
                </p>
                <div className="mt-4">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  {plan.price > 0 && (
                    <span className="text-muted-foreground">/month</span>
                  )}
                </div>
              </div>

              <div className="mb-6 space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2.5">
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
                {plan.notIncluded.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-2.5 opacity-40"
                  >
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {isCurrent ? (
                subscription.tier !== "FREE" ? (
                  <button
                    onClick={handleCancel}
                    disabled={loading === "cancel"}
                    className="w-full rounded-xl border-2 border-red-200 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                  >
                    {loading === "cancel" ? "Cancelling..." : "Cancel Plan"}
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full rounded-xl border-2 border-primary/10 py-3 text-sm font-semibold text-muted-foreground cursor-not-allowed"
                  >
                    Current Plan
                  </button>
                )
              ) : (
                <button
                  onClick={() => handleSubscribe(plan.tier)}
                  disabled={loading === plan.tier}
                  className={`w-full rounded-xl py-3 text-sm font-semibold transition-all disabled:opacity-50 ${
                    plan.popular
                      ? "btn-primary"
                      : isDowngrade
                      ? "border-2 border-primary/20 text-primary hover:bg-primary/5"
                      : "border-2 border-primary/20 text-primary hover:bg-primary/5"
                  }`}
                >
                  {loading === plan.tier
                    ? "Processing..."
                    : isDowngrade
                    ? "Downgrade"
                    : plan.price === 0
                    ? "Get Started"
                    : "Upgrade Now"}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* FAQ */}
      <div className="mt-12 rounded-2xl border border-primary/10 bg-white p-8">
        <h2 className="text-lg font-bold mb-6">Frequently Asked Questions</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold mb-1">How does billing work?</p>
            <p className="text-sm text-muted-foreground">
              Subscription fees are deducted from your wallet balance monthly.
              Make sure you have sufficient funds to avoid interruption.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold mb-1">Can I change plans?</p>
            <p className="text-sm text-muted-foreground">
              Yes! Upgrade or downgrade anytime. When upgrading, the new rate
              takes effect immediately. When downgrading, you keep access until
              the current period ends.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold mb-1">What happens when I cancel?</p>
            <p className="text-sm text-muted-foreground">
              You&apos;ll retain access to paid features until the end of your current
              billing period, then revert to the Free plan.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold mb-1">Is there a free trial?</p>
            <p className="text-sm text-muted-foreground">
              The Free plan gives you full access to basic features with no time
              limit. Upgrade when you&apos;re ready for more.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
