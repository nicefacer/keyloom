import { getDemoBuyer } from "@/lib/demo-user";
import { getBuyerDashboardData } from "@/lib/queries/buyer";
import { formatCurrency } from "@/lib/utils";
import { redirect } from "next/navigation";
import Link from "next/link";
import { BuyerAIChat } from "@/components/dashboard/ai/buyer-ai-chat";

export default async function BuyerDashboard() {
  const user = await getDemoBuyer();
  if (!user) redirect("/login");

  const data = await getBuyerDashboardData(user.id);
  const { stats, portfolioProgress, offers, notifications } = data;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">
          Welcome back, {user.name?.split(" ")[0]}
        </h1>
        <p className="text-muted-foreground">
          Your ownership progress at a glance
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <p className="text-sm font-medium text-muted-foreground">
            Properties Owned
          </p>
          <p className="mt-2 text-3xl font-bold">{stats.propertiesOwned}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Active agreements
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <p className="text-sm font-medium text-muted-foreground">
            Equity Built
          </p>
          <p className="mt-2 text-3xl font-bold text-primary">
            {formatCurrency(stats.equityBuilt)}
          </p>
          <div className="mt-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>of {formatCurrency(stats.totalPropertyValue)}</span>
              <span>
                {stats.totalPropertyValue > 0
                  ? Math.round(
                      (stats.equityBuilt / stats.totalPropertyValue) * 100
                    )
                  : 0}
                %
              </span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary"
                style={{
                  width: `${stats.totalPropertyValue > 0 ? Math.round((stats.equityBuilt / stats.totalPropertyValue) * 100) : 0}%`,
                }}
              />
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <p className="text-sm font-medium text-muted-foreground">
            Monthly Obligations
          </p>
          <p className="mt-2 text-3xl font-bold">
            {formatCurrency(stats.monthlyObligations)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Total monthly payments
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <p className="text-sm font-medium text-muted-foreground">
            Next Payment
          </p>
          {stats.nextPayment ? (
            <>
              <p className="mt-2 text-3xl font-bold text-primary">
                {formatCurrency(stats.nextPayment.amount)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Due{" "}
                {new Date(stats.nextPayment.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">
              No upcoming payments
            </p>
          )}
        </div>
      </div>

      {/* Credit Progress + Health Score */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <h2 className="text-lg font-semibold">Credit Progress</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Based on your payment history
          </p>
          <div className="mt-4 flex items-center gap-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-primary">
              <span className="text-2xl font-bold">{stats.onTimeRate}%</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between gap-8">
                <span className="text-muted-foreground">On-time payments</span>
                <span className="font-medium">{stats.onTimeRate}%</span>
              </div>
              <div className="flex justify-between gap-8">
                <span className="text-muted-foreground">Pending offers</span>
                <span className="font-medium">
                  {offers.filter((o) => o.status === "PENDING").length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {stats.latestScore && (
          <div className="rounded-2xl border border-primary/10 bg-white p-6">
            <h2 className="text-lg font-semibold">Health Score</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Your platform trust rating
            </p>
            <div className="mt-4 flex items-center gap-6">
              <span
                className={`text-4xl font-bold ${
                  stats.latestScore.score.startsWith("A")
                    ? "text-green-600"
                    : stats.latestScore.score === "B"
                      ? "text-yellow-600"
                      : "text-red-600"
                }`}
              >
                {stats.latestScore.score}
              </span>
              <div className="flex-1 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment History</span>
                  <span className="font-medium">
                    {stats.latestScore.paymentHistory}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Income Verified</span>
                  <span className="font-medium">
                    {stats.latestScore.incomeVerification}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Employment</span>
                  <span className="font-medium">
                    {stats.latestScore.employmentStability}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Platform Behavior
                  </span>
                  <span className="font-medium">
                    {stats.latestScore.platformBehavior}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-semibold">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Link
            href="/dashboard/buyer/discover"
            className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-white p-5 transition hover:border-primary/50 hover:shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg font-bold text-primary">
              S
            </div>
            <div>
              <p className="font-medium">Discover Properties</p>
              <p className="text-sm text-muted-foreground">
                Browse available listings
              </p>
            </div>
          </Link>
          <Link
            href="/dashboard/buyer/portfolio"
            className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-white p-5 transition hover:border-primary/50 hover:shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg">
              P
            </div>
            <div>
              <p className="font-medium">My Portfolio</p>
              <p className="text-sm text-muted-foreground">
                Track ownership progress
              </p>
            </div>
          </Link>
          <Link
            href="/dashboard/buyer/payments"
            className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-white p-5 transition hover:border-primary/50 hover:shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg">
              $
            </div>
            <div>
              <p className="font-medium">Payment History</p>
              <p className="text-sm text-muted-foreground">
                View past &amp; upcoming
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* Ownership Progress */}
      {portfolioProgress.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Ownership Progress</h2>
          <div className="space-y-4">
            {portfolioProgress.map((p) => (
              <div key={p.agreementId} className="rounded-2xl border border-primary/10 bg-white p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{p.property.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {p.property.address}, {p.property.city},{" "}
                      {p.property.state}
                    </p>
                  </div>
                  <span className="text-lg font-bold">
                    {p.completionPercent}%
                  </span>
                </div>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${p.completionPercent}%` }}
                  />
                </div>
                <div className="mt-3 grid grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Total Price
                    </p>
                    <p className="font-medium">
                      {formatCurrency(p.totalPrice)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Paid</p>
                    <p className="font-medium text-primary">
                      {formatCurrency(p.totalPaid)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Remaining</p>
                    <p className="font-medium">
                      {formatCurrency(p.remaining)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Monthly</p>
                    <p className="font-medium">
                      {formatCurrency(p.monthlyPayment)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Recent Activity</h2>
          <div className="space-y-2">
            {notifications.slice(0, 5).map((n) => (
              <div
                key={n.id}
                className={`flex items-start gap-3 rounded-lg border p-4 ${
                  !n.read ? "bg-primary/5 border-primary/20" : "bg-card"
                }`}
              >
                <div
                  className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${
                    !n.read ? "bg-primary" : "bg-transparent"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{n.title}</p>
                  <p className="text-sm text-muted-foreground">{n.message}</p>
                </div>
                <p className="shrink-0 text-xs text-muted-foreground">
                  {new Date(n.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Chat Widget */}
      <BuyerAIChat />
    </div>
  );
}
