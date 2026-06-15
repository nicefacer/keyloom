"use client";

import { useState } from "react";
import { featureMarketplaceListing, delistMarketplaceListing, reactivateMarketplaceListing } from "@/lib/actions/admin";

export function MarketplaceAdminActions({
  listingId,
  status,
}: {
  listingId: string;
  status: string;
}) {
  const [loading, setLoading] = useState(false);

  if (status === "SOLD") {
    return <span className="text-xs text-muted-foreground">Completed</span>;
  }

  return (
    <div className="flex items-center justify-end gap-1">
      {status === "ACTIVE" && (
        <>
          <button
            onClick={async () => { setLoading(true); await featureMarketplaceListing(listingId, 30); setLoading(false); }}
            disabled={loading}
            className="rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700 hover:bg-amber-200 disabled:opacity-50"
          >
            Feature
          </button>
          <button
            onClick={async () => { setLoading(true); await delistMarketplaceListing(listingId); setLoading(false); }}
            disabled={loading}
            className="rounded-lg bg-red-100 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-200 disabled:opacity-50"
          >
            Delist
          </button>
        </>
      )}
      {status === "CANCELLED" && (
        <button
          onClick={async () => { setLoading(true); await reactivateMarketplaceListing(listingId); setLoading(false); }}
          disabled={loading}
          className="rounded-lg bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700 hover:bg-green-200 disabled:opacity-50"
        >
          Reactivate
        </button>
      )}
    </div>
  );
}
