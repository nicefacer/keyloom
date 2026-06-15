"use client";

import { useState } from "react";
import { recalculateHealthScore } from "@/lib/actions/admin";

export function HealthScoreActions({
  buyerId,
  buyerName,
  type,
}: {
  buyerId: string;
  buyerName: string;
  type: "calculate" | "recalculate";
}) {
  const [loading, setLoading] = useState(false);

  async function handleRecalculate() {
    setLoading(true);
    await recalculateHealthScore(buyerId);
    setLoading(false);
  }

  if (type === "calculate") {
    return (
      <button
        onClick={handleRecalculate}
        disabled={loading}
        className="inline-flex items-center gap-1 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 disabled:opacity-50"
      >
        {loading ? "..." : `Score ${buyerName}`}
      </button>
    );
  }

  return (
    <button
      onClick={handleRecalculate}
      disabled={loading}
      className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 disabled:opacity-50"
    >
      {loading ? "..." : "Recalculate"}
    </button>
  );
}
