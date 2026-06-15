"use client";

import { useState, useTransition } from "react";
import {
  terminateAgreement,
  flagDefault,
  activateAgreement,
} from "@/lib/actions/admin";

interface AgreementActionsProps {
  agreementId: string;
  status: string;
}

export function AgreementActions({
  agreementId,
  status,
}: AgreementActionsProps) {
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
            {(status === "DRAFT" || status === "PENDING_SIGNATURES") && (
              <button
                onClick={() => run(() => activateAgreement(agreementId))}
                className="flex w-full items-center rounded-md px-3 py-2 text-xs text-green-600 hover:bg-muted transition"
              >
                Activate Agreement
              </button>
            )}
            {status === "ACTIVE" && (
              <button
                onClick={() => run(() => flagDefault(agreementId))}
                className="flex w-full items-center rounded-md px-3 py-2 text-xs text-yellow-600 hover:bg-muted transition"
              >
                Flag as Defaulted
              </button>
            )}
            {status === "DEFAULTED" && (
              <button
                onClick={() => run(() => activateAgreement(agreementId))}
                className="flex w-full items-center rounded-md px-3 py-2 text-xs text-green-600 hover:bg-muted transition"
              >
                Reinstate Agreement
              </button>
            )}
            {status !== "TERMINATED" && status !== "COMPLETED" && (
              <>
                <div className="my-1 border-t" />
                <button
                  onClick={() => run(() => terminateAgreement(agreementId))}
                  className="flex w-full items-center rounded-md px-3 py-2 text-xs text-red-600 hover:bg-red-50 transition"
                >
                  Terminate Agreement
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
