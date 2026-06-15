import { getDemoBuyer } from "@/lib/demo-user";
import { getBuyerDashboardData } from "@/lib/queries/buyer";
import { redirect } from "next/navigation";

export default async function BuyerReputation() {
  const user = await getDemoBuyer();
  if (!user) redirect("/login");

  const data = await getBuyerDashboardData(user.id);
  const { healthScores, stats, payments } = data;

  const totalOnTime = payments.filter((p) => p.status === "PAID").length;
  const totalLate = payments.filter((p) => p.status === "LATE").length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">
          Reputation Score
        </h1>
        <p className="text-muted-foreground">
          Your trust profile on Keyloom
        </p>
      </div>

      {/* Current Score */}
      {stats.latestScore ? (
        <div className="mb-8 rounded-xl border bg-card p-8">
          <div className="flex items-center gap-8">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-primary">
              <span
                className={`text-5xl font-bold ${
                  stats.latestScore.score.startsWith("A")
                    ? "text-green-600"
                    : stats.latestScore.score === "B"
                      ? "text-yellow-600"
                      : "text-red-600"
                }`}
              >
                {stats.latestScore.score}
              </span>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold">Overall Score</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Based on your platform activity and payment history
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Payment History
                    </span>
                    <span className="font-medium">
                      {stats.latestScore.paymentHistory}%
                    </span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-green-500"
                      style={{
                        width: `${stats.latestScore.paymentHistory}%`,
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Income Verification
                    </span>
                    <span className="font-medium">
                      {stats.latestScore.incomeVerification}%
                    </span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-blue-500"
                      style={{
                        width: `${stats.latestScore.incomeVerification}%`,
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Employment Stability
                    </span>
                    <span className="font-medium">
                      {stats.latestScore.employmentStability}%
                    </span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-purple-500"
                      style={{
                        width: `${stats.latestScore.employmentStability}%`,
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Platform Behavior
                    </span>
                    <span className="font-medium">
                      {stats.latestScore.platformBehavior}%
                    </span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-orange-500"
                      style={{
                        width: `${stats.latestScore.platformBehavior}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mb-8 rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium">No score yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Your reputation score will be calculated once you have payment
            history
          </p>
        </div>
      )}

      {/* Payment Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="text-sm text-muted-foreground">On-time Payments</p>
          <p className="mt-1 text-2xl font-bold text-green-600">
            {totalOnTime}
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="text-sm text-muted-foreground">Late Payments</p>
          <p className="mt-1 text-2xl font-bold text-orange-600">
            {totalLate}
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="text-sm text-muted-foreground">On-time Rate</p>
          <p className="mt-1 text-2xl font-bold">{stats.onTimeRate}%</p>
        </div>
      </div>

      {/* Score History */}
      {healthScores.length > 1 && (
        <div className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Score History</h2>
          <div className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gradient-to-r from-primary/5 to-emerald-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                    Date
                  </th>
                  <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                    Score
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                    Payment
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                    Income
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                    Employment
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                    Behavior
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary/5">
                {healthScores.map((hs) => (
                  <tr key={hs.id}>
                    <td className="px-4 py-3">
                      {new Date(hs.calculatedAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-center font-bold">
                      {hs.score}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {hs.paymentHistory}%
                    </td>
                    <td className="px-4 py-3 text-right">
                      {hs.incomeVerification}%
                    </td>
                    <td className="px-4 py-3 text-right">
                      {hs.employmentStability}%
                    </td>
                    <td className="px-4 py-3 text-right">
                      {hs.platformBehavior}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
