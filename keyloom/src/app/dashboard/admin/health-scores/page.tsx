import { prisma } from "@/lib/prisma";
import { HealthScoreActions } from "@/components/dashboard/admin/health-score-actions";

export default async function AdminHealthScores() {
  const scores = await prisma.buyerHealthScore.findMany({
    orderBy: { calculatedAt: "desc" },
    include: {
      buyer: {
        select: { id: true, name: true, email: true, identityVerified: true, incomeVerified: true },
      },
    },
  });

  const buyersWithoutScores = await prisma.user.findMany({
    where: {
      role: "BUYER",
      healthScores: { none: {} },
    },
    select: { id: true, name: true, email: true },
  });

  const latestScores = new Map<string, typeof scores[0]>();
  for (const s of scores) {
    if (!latestScores.has(s.buyerId)) {
      latestScores.set(s.buyerId, s);
    }
  }

  const gradeColors: Record<string, string> = {
    "A+": "bg-emerald-100 text-emerald-700",
    A: "bg-green-100 text-green-700",
    B: "bg-blue-100 text-blue-700",
    C: "bg-yellow-100 text-yellow-700",
    D: "bg-orange-100 text-orange-700",
    F: "bg-red-100 text-red-700",
  };

  const avgScore = scores.length > 0
    ? (scores.reduce((s, sc) => s + (sc.paymentHistory + sc.incomeVerification + sc.employmentStability + sc.platformBehavior) / 4, 0) / scores.length).toFixed(0)
    : "0";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Buyer Health Scores</h1>
        <p className="text-sm text-muted-foreground">Monitor and manage buyer creditworthiness</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold">{latestScores.size}</p>
          <p className="text-xs text-muted-foreground">Scored Buyers</p>
        </div>
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-emerald-600">{[...latestScores.values()].filter((s) => s.score === "A+" || s.score === "A").length}</p>
          <p className="text-xs text-muted-foreground">A+ / A Grade</p>
        </div>
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-yellow-600">{[...latestScores.values()].filter((s) => s.score === "C" || s.score === "D" || s.score === "F").length}</p>
          <p className="text-xs text-muted-foreground">At Risk (C/D/F)</p>
        </div>
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-blue-600">{avgScore}%</p>
          <p className="text-xs text-muted-foreground">Avg. Score</p>
        </div>
      </div>

      {buyersWithoutScores.length > 0 && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
          <h3 className="text-sm font-semibold text-amber-800 mb-2">Unscored Buyers ({buyersWithoutScores.length})</h3>
          <div className="flex flex-wrap gap-2">
            {buyersWithoutScores.map((b) => (
              <HealthScoreActions key={b.id} buyerId={b.id} buyerName={b.name || b.email} type="calculate" />
            ))}
          </div>
        </div>
      )}

      <div className="rounded-2xl border-2 border-primary/10 bg-white shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Buyer</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">Grade</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">Payment</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">Income</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">Employment</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">Behavior</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">Calculated</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {[...latestScores.values()].map((score) => (
              <tr key={score.id} className="hover:bg-gray-50/50">
                <td className="px-4 py-3">
                  <p className="font-medium">{score.buyer.name}</p>
                  <p className="text-xs text-muted-foreground">{score.buyer.email}</p>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${gradeColors[score.score] || "bg-gray-100 text-gray-600"}`}>
                    {score.score}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <div className="h-1.5 w-16 rounded-full bg-gray-200 overflow-hidden">
                      <div className="h-full rounded-full bg-emerald-500" style={{ width: `${score.paymentHistory}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground">{score.paymentHistory}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <div className="h-1.5 w-16 rounded-full bg-gray-200 overflow-hidden">
                      <div className="h-full rounded-full bg-blue-500" style={{ width: `${score.incomeVerification}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground">{score.incomeVerification}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <div className="h-1.5 w-16 rounded-full bg-gray-200 overflow-hidden">
                      <div className="h-full rounded-full bg-purple-500" style={{ width: `${score.employmentStability}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground">{score.employmentStability}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <div className="h-1.5 w-16 rounded-full bg-gray-200 overflow-hidden">
                      <div className="h-full rounded-full bg-amber-500" style={{ width: `${score.platformBehavior}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground">{score.platformBehavior}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center text-xs text-muted-foreground">
                  {score.calculatedAt.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                </td>
                <td className="px-4 py-3 text-right">
                  <HealthScoreActions buyerId={score.buyerId} buyerName={score.buyer.name || ""} type="recalculate" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
