import { getDemoSeller } from "@/lib/demo-user";
import { getSellerDashboardData } from "@/lib/queries/seller";
import { formatCurrency } from "@/lib/utils";
import { IncomeChart } from "@/components/dashboard/seller/income-chart";
import { SellerAIChat } from "@/components/dashboard/ai/seller-ai-chat";
import { redirect } from "next/navigation";

export default async function SellerDashboard() {
  const user = await getDemoSeller();
  if (!user) redirect("/login");

  const data = await getSellerDashboardData(user.id);
  const { stats, agreements, notifications } = data;

  const buyerScore = agreements[0]?.buyer?.healthScores?.[0];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">
          Welcome back, {user.name?.split(" ")[0]}
        </h1>
        <p className="text-muted-foreground">
          Your retirement income overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Monthly Retirement Income */}
        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <p className="text-sm font-medium text-muted-foreground">
            Monthly Retirement Income
          </p>
          <p className="mt-2 text-3xl font-bold text-primary">
            {formatCurrency(stats.monthlyExpected)}
            <span className="text-base font-normal text-muted-foreground">
              /mo
            </span>
          </p>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Collected</span>
            <span className="font-medium">
              {formatCurrency(stats.monthlyCollected)}
            </span>
          </div>
          <div className="mt-1 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Status</span>
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                stats.paymentStatus === "Paid"
                  ? "bg-green-100 text-green-700"
                  : stats.paymentStatus === "Pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-gray-100 text-gray-700"
              }`}
            >
              {stats.paymentStatus}
            </span>
          </div>
        </div>

        {/* Portfolio Value */}
        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <p className="text-sm font-medium text-muted-foreground">
            Portfolio Value
          </p>
          <p className="mt-2 text-3xl font-bold">
            {formatCurrency(stats.totalPortfolioValue)}
          </p>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Remaining</span>
            <span className="font-medium">
              {formatCurrency(stats.totalRemaining)}
            </span>
          </div>
          <div className="mt-1 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Paid Off</span>
            <div className="flex items-center gap-2">
              <div className="h-2 w-16 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${stats.paidOffPercent}%` }}
                />
              </div>
              <span className="font-medium">{stats.paidOffPercent}%</span>
            </div>
          </div>
        </div>

        {/* Buyer Health Score */}
        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <p className="text-sm font-medium text-muted-foreground">
            Buyer Health Score
          </p>
          {buyerScore ? (
            <>
              <p className="mt-2 text-3xl font-bold">
                <span
                  className={
                    buyerScore.score.startsWith("A")
                      ? "text-green-600"
                      : buyerScore.score === "B"
                        ? "text-yellow-600"
                        : "text-red-600"
                  }
                >
                  {buyerScore.score}
                </span>
              </p>
              <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                <div className="flex justify-between">
                  <span>Payment History</span>
                  <span className="font-medium text-foreground">
                    {buyerScore.paymentHistory}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Income Verified</span>
                  <span className="font-medium text-foreground">
                    {buyerScore.incomeVerification}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Employment</span>
                  <span className="font-medium text-foreground">
                    {buyerScore.employmentStability}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Platform Behavior</span>
                  <span className="font-medium text-foreground">
                    {buyerScore.platformBehavior}%
                  </span>
                </div>
              </div>
            </>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">
              No active buyers yet
            </p>
          )}
        </div>

        {/* Next Expected Payment */}
        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <p className="text-sm font-medium text-muted-foreground">
            Next Expected Payment
          </p>
          {stats.nextPayment ? (
            <>
              <p className="mt-2 text-3xl font-bold text-primary">
                {formatCurrency(stats.nextPayment.amount)}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Due{" "}
                <span className="font-medium text-foreground">
                  {new Date(stats.nextPayment.date).toLocaleDateString(
                    "en-US",
                    { month: "long", day: "numeric" }
                  )}
                </span>
              </p>
            </>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">
              No upcoming payments
            </p>
          )}
          <div className="mt-3 text-sm">
            <span className="text-muted-foreground">Active Agreements</span>
            <span className="ml-2 font-medium">
              {agreements.filter((a) => a.status === "ACTIVE").length}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-semibold">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <a
            href="/dashboard/seller/properties/new"
            className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-white p-5 transition hover:border-primary/50 hover:shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg font-bold text-primary">
              +
            </div>
            <div>
              <p className="font-medium">List a Property</p>
              <p className="text-sm text-muted-foreground">
                Start receiving offers
              </p>
            </div>
          </a>
          <a
            href="/dashboard/seller/offers"
            className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-white p-5 transition hover:border-primary/50 hover:shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg">
              &#9993;
            </div>
            <div>
              <p className="font-medium">View Offers</p>
              <p className="text-sm text-muted-foreground">
                {stats.pendingOffers} pending
              </p>
            </div>
          </a>
          <a
            href="/dashboard/seller/payments"
            className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-white p-5 transition hover:border-primary/50 hover:shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg">
              $
            </div>
            <div>
              <p className="font-medium">Payment History</p>
              <p className="text-sm text-muted-foreground">
                Track your income
              </p>
            </div>
          </a>
        </div>
      </div>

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

      {/* Retirement Income Forecast */}
      <div className="mt-8 rounded-2xl border border-primary/10 bg-white p-6">
        <h2 className="mb-2 text-lg font-semibold">
          Retirement Income Forecast
        </h2>
        <p className="text-sm text-muted-foreground">
          Projected cumulative income over time based on active agreements
        </p>
        <div className="mt-4 h-64">
          <IncomeChart monthlyIncome={stats.monthlyExpected} />
        </div>
      </div>

      {/* AI Chat Widget */}
      <SellerAIChat />
    </div>
  );
}
