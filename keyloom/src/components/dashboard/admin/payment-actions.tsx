"use client";

import { useState, useTransition } from "react";
import { markPaymentPaid, refundPayment } from "@/lib/actions/admin";

interface PaymentActionsProps {
  paymentId: string;
  status: string;
}

export function PaymentActions({ paymentId, status }: PaymentActionsProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function run(action: () => Promise<void>) {
    startTransition(async () => {
      await action();
      setOpen(false);
    });
  }

  if (status === "REFUNDED") return null;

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
          <div className="absolute right-0 z-50 mt-1 w-40 rounded-lg border bg-popover p-1 shadow-lg">
            {(status === "SCHEDULED" || status === "PENDING" || status === "LATE" || status === "MISSED") && (
              <button
                onClick={() => run(() => markPaymentPaid(paymentId))}
                className="flex w-full items-center rounded-md px-3 py-2 text-xs text-green-600 hover:bg-muted transition"
              >
                Mark as Paid
              </button>
            )}
            {status === "PAID" && (
              <button
                onClick={() => run(() => refundPayment(paymentId))}
                className="flex w-full items-center rounded-md px-3 py-2 text-xs text-red-600 hover:bg-red-50 transition"
              >
                Refund Payment
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
