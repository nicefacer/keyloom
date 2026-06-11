"use client";

import { respondToOffer } from "@/lib/actions/seller";
import { useState } from "react";

export function OfferActions({ offerId }: { offerId: string }) {
  const [loading, setLoading] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleAction(action: "ACCEPTED" | "REJECTED" | "COUNTERED") {
    setLoading(action);
    try {
      await respondToOffer(offerId, action);
      setDone(true);
    } finally {
      setLoading(null);
    }
  }

  if (done) {
    return (
      <p className="text-sm font-medium text-muted-foreground">
        Response submitted
      </p>
    );
  }

  return (
    <div className="flex gap-3">
      <button
        onClick={() => handleAction("ACCEPTED")}
        disabled={loading !== null}
        className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
      >
        {loading === "ACCEPTED" ? "Accepting..." : "Accept"}
      </button>
      <button
        onClick={() => handleAction("COUNTERED")}
        disabled={loading !== null}
        className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted disabled:opacity-50"
      >
        {loading === "COUNTERED" ? "Countering..." : "Counter"}
      </button>
      <button
        onClick={() => handleAction("REJECTED")}
        disabled={loading !== null}
        className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
      >
        {loading === "REJECTED" ? "Rejecting..." : "Reject"}
      </button>
    </div>
  );
}
