"use client";

import { makeOffer } from "@/lib/actions/buyer";
import { formatCurrency } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function MakeOfferForm({
  propertyId,
  buyerId,
  askingPrice,
  suggestedDown,
  suggestedMonthly,
  suggestedTerm,
}: {
  propertyId: string;
  buyerId: string;
  askingPrice: number;
  suggestedDown: number;
  suggestedMonthly: number;
  suggestedTerm: number;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    try {
      await makeOffer({
        propertyId,
        buyerId,
        downPaymentOffered: Number(formData.get("downPayment")),
        monthlyPaymentOffered: Number(formData.get("monthlyPayment")),
        termYears: Number(formData.get("termYears")),
        message: (formData.get("message") as string) || undefined,
      });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="text-center">
        <p className="text-lg font-medium text-primary">Offer Submitted!</p>
        <p className="mt-2 text-sm text-muted-foreground">
          The seller will review your offer and respond.
        </p>
        <button
          onClick={() => router.push("/dashboard/buyer/discover")}
          className="mt-4 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
        >
          Browse More Properties
        </button>
      </div>
    );
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Asking price: {formatCurrency(askingPrice)}
      </p>
      <div>
        <label className="mb-1 block text-sm font-medium">
          Down Payment ($)
        </label>
        <input
          name="downPayment"
          type="number"
          required
          defaultValue={suggestedDown}
          className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">
          Monthly Payment ($)
        </label>
        <input
          name="monthlyPayment"
          type="number"
          required
          defaultValue={suggestedMonthly}
          className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Term (years)</label>
        <input
          name="termYears"
          type="number"
          required
          defaultValue={suggestedTerm}
          className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">
          Message to Seller
        </label>
        <textarea
          name="message"
          rows={3}
          placeholder="Tell the seller about yourself..."
          className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Offer"}
      </button>
    </form>
  );
}
