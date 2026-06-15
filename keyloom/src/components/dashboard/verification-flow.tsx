"use client";

import { verifyIdentity, verifyIncome } from "@/lib/actions/verification";
import { useState } from "react";

type Step = "overview" | "identity" | "income" | "complete";

export function VerificationFlow({
  userId,
  identityVerified,
  incomeVerified,
  userName,
}: {
  userId: string;
  identityVerified: boolean;
  incomeVerified: boolean;
  userName: string;
}) {
  const [step, setStep] = useState<Step>("overview");
  const [loading, setLoading] = useState(false);
  const [idDone, setIdDone] = useState(identityVerified);
  const [incomeDone, setIncomeDone] = useState(incomeVerified);

  async function handleIdentityVerify(formData: FormData) {
    setLoading(true);
    try {
      await verifyIdentity({
        userId,
        fullName: formData.get("fullName") as string,
        dateOfBirth: formData.get("dateOfBirth") as string,
        ssn: formData.get("ssn") as string,
        address: formData.get("address") as string,
      });
      setIdDone(true);
      setStep("overview");
    } finally {
      setLoading(false);
    }
  }

  async function handleIncomeVerify() {
    setLoading(true);
    try {
      await verifyIncome({ userId, plaidToken: "mock-token" });
      setIncomeDone(true);
      setStep("overview");
    } finally {
      setLoading(false);
    }
  }

  if (step === "identity") {
    return (
      <div className="rounded-2xl border border-primary/10 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold">Identity Verification</h2>
        <p className="mb-6 text-sm text-muted-foreground">
          Powered by Persona (mock). Your information is encrypted and secure.
        </p>
        <form action={handleIdentityVerify} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">
                Full Legal Name
              </label>
              <input
                name="fullName"
                required
                defaultValue={userName}
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Date of Birth
              </label>
              <input
                name="dateOfBirth"
                type="date"
                required
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                SSN (last 4 digits)
              </label>
              <input
                name="ssn"
                required
                maxLength={4}
                pattern="\d{4}"
                placeholder="1234"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Address</label>
              <input
                name="address"
                required
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify Identity"}
            </button>
            <button
              type="button"
              onClick={() => setStep("overview")}
              className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  if (step === "income") {
    return (
      <div className="rounded-2xl border border-primary/10 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold">Income Verification</h2>
        <p className="mb-6 text-sm text-muted-foreground">
          Connect your bank account via Plaid (mock) to verify income.
        </p>
        <div className="mb-6 rounded-lg border-2 border-dashed p-8 text-center">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-muted text-2xl">
            B
          </div>
          <p className="font-medium">Connect Your Bank</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Securely link your bank account to verify income
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleIncomeVerify}
            disabled={loading}
            className="rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? "Connecting..." : "Connect Bank Account"}
          </button>
          <button
            onClick={() => setStep("overview")}
            className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Identity Verification */}
      <div className="rounded-2xl border border-primary/10 bg-white p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold ${
                idDone
                  ? "bg-green-100 text-green-700"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {idDone ? "✓" : "1"}
            </div>
            <div>
              <h3 className="font-semibold">Identity Verification</h3>
              <p className="text-sm text-muted-foreground">
                Verify your identity with a government-issued ID
              </p>
            </div>
          </div>
          {idDone ? (
            <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
              Verified
            </span>
          ) : (
            <button
              onClick={() => setStep("identity")}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Start
            </button>
          )}
        </div>
      </div>

      {/* Income Verification */}
      <div className="rounded-2xl border border-primary/10 bg-white p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold ${
                incomeDone
                  ? "bg-green-100 text-green-700"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {incomeDone ? "✓" : "2"}
            </div>
            <div>
              <h3 className="font-semibold">Income Verification</h3>
              <p className="text-sm text-muted-foreground">
                Connect your bank to verify income and employment
              </p>
            </div>
          </div>
          {incomeDone ? (
            <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
              Verified
            </span>
          ) : (
            <button
              onClick={() => setStep("income")}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Start
            </button>
          )}
        </div>
      </div>

      {/* Status Summary */}
      <div className="rounded-2xl border border-primary/10 bg-white p-6">
        <h3 className="mb-3 font-semibold">Verification Status</h3>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="mb-1 flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">
                {(idDone ? 1 : 0) + (incomeDone ? 1 : 0)}/2 complete
              </span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{
                  width: `${((idDone ? 1 : 0) + (incomeDone ? 1 : 0)) * 50}%`,
                }}
              />
            </div>
          </div>
        </div>
        {idDone && incomeDone && (
          <p className="mt-3 text-sm text-green-600 font-medium">
            Fully verified! You have access to all platform features.
          </p>
        )}
      </div>
    </div>
  );
}
