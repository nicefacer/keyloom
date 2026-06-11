"use client";

import { useState } from "react";

export function MakePaymentButton({
  paymentId,
  amount,
  onSuccess,
}: {
  paymentId: string;
  amount: number;
  onSuccess?: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    status: string;
    transactionId: string;
  } | null>(null);

  async function processPayment() {
    setLoading(true);
    try {
      const res = await fetch("/api/payments/process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentId }),
      });

      const data = await res.json();
      if (res.ok) {
        setResult({ status: data.status, transactionId: data.transactionId });
        onSuccess?.();
      } else {
        setResult({ status: "failed", transactionId: "" });
      }
    } catch {
      setResult({ status: "failed", transactionId: "" });
    } finally {
      setLoading(false);
    }
  }

  if (result) {
    return (
      <div
        className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium ${
          result.status === "succeeded"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {result.status === "succeeded" ? (
          <>Paid — {result.transactionId}</>
        ) : (
          <>Payment failed</>
        )}
      </div>
    );
  }

  return (
    <button
      onClick={processPayment}
      disabled={loading}
      className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
    >
      {loading ? (
        "Processing..."
      ) : (
        <>Pay ${amount.toLocaleString()}</>
      )}
    </button>
  );
}
