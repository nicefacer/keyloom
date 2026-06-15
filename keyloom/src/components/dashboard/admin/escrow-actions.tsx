"use client";

import { useState } from "react";
import { releaseEscrow, refundEscrow } from "@/lib/actions/admin";

export function EscrowActions({
  agreementId,
  currentStatus,
}: {
  agreementId: string;
  currentStatus: string;
}) {
  const [loading, setLoading] = useState(false);

  if (currentStatus === "RELEASED" || currentStatus === "REFUNDED") {
    return <span className="text-xs text-muted-foreground">Finalized</span>;
  }

  return (
    <div className="flex items-center justify-end gap-1">
      <button
        onClick={async () => { setLoading(true); await releaseEscrow(agreementId); setLoading(false); }}
        disabled={loading}
        className="rounded-lg bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700 hover:bg-green-200 disabled:opacity-50"
      >
        Release
      </button>
      <button
        onClick={async () => { setLoading(true); await refundEscrow(agreementId); setLoading(false); }}
        disabled={loading}
        className="rounded-lg bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-700 hover:bg-blue-200 disabled:opacity-50"
      >
        Refund
      </button>
    </div>
  );
}
