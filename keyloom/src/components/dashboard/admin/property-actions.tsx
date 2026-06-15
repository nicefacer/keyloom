"use client";

import { useState, useTransition } from "react";
import {
  approveProperty,
  delistProperty,
  reactivateProperty,
} from "@/lib/actions/admin";

interface PropertyActionsProps {
  propertyId: string;
  status: string;
}

export function PropertyActions({ propertyId, status }: PropertyActionsProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function run(action: () => Promise<void>) {
    startTransition(async () => {
      await action();
      setOpen(false);
    });
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        disabled={isPending}
        className="inline-flex items-center rounded-md border px-2.5 py-1.5 text-xs font-medium hover:bg-muted transition disabled:opacity-50"
      >
        {isPending ? "..." : "Actions"}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-50 mt-1 w-44 rounded-lg border bg-popover p-1 shadow-lg">
            {status === "DRAFT" && (
              <button
                onClick={() => run(() => approveProperty(propertyId))}
                className="flex w-full items-center rounded-md px-3 py-2 text-xs text-green-600 hover:bg-muted transition"
              >
                Approve & Activate
              </button>
            )}
            {status === "DELISTED" && (
              <button
                onClick={() => run(() => reactivateProperty(propertyId))}
                className="flex w-full items-center rounded-md px-3 py-2 text-xs text-green-600 hover:bg-muted transition"
              >
                Reactivate
              </button>
            )}
            {(status === "ACTIVE" || status === "DRAFT") && (
              <button
                onClick={() => run(() => delistProperty(propertyId))}
                className="flex w-full items-center rounded-md px-3 py-2 text-xs text-red-600 hover:bg-red-50 transition"
              >
                Delist Property
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
