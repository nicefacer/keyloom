"use client";

import { useState, useEffect } from "react";

type SigningStatus = {
  id: string;
  status: "SENT" | "VIEWED" | "SIGNED";
  signerEmail: string;
  documentUrl: string;
  createdAt: string;
  signedAt?: string;
};

export function SigningFlow({ agreementId }: { agreementId: string }) {
  const [status, setStatus] = useState<SigningStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    async function fetchStatus() {
      try {
        const res = await fetch(
          `/api/documents/status?agreementId=${agreementId}`
        );
        if (res.ok) {
          const data = await res.json();
          setStatus(data);
        }
      } catch {
        // no signing request yet
      } finally {
        setChecking(false);
      }
    }
    fetchStatus();
  }, [agreementId]);

  async function sendForSigning() {
    setLoading(true);
    try {
      const res = await fetch("/api/documents/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agreementId }),
      });
      if (res.ok) {
        const data = await res.json();
        setStatus(data);
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }

  async function completeSignature() {
    setLoading(true);
    try {
      const res = await fetch("/api/documents/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agreementId, action: "complete" }),
      });
      if (res.ok) {
        const data = await res.json();
        setStatus(data);
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }

  if (checking) {
    return (
      <div className="rounded-2xl border border-primary/10 bg-white p-6">
        <p className="text-sm text-muted-foreground">Loading signing status...</p>
      </div>
    );
  }

  const steps = [
    { key: "SENT", label: "Sent", description: "Document sent for review" },
    { key: "VIEWED", label: "Viewed", description: "Recipient opened document" },
    { key: "SIGNED", label: "Signed", description: "All parties have signed" },
  ];

  const statusIndex = status
    ? steps.findIndex((s) => s.key === status.status)
    : -1;

  return (
    <div className="rounded-2xl border border-primary/10 bg-white p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">E-Signature</h3>
        {status && (
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
              status.status === "SIGNED"
                ? "bg-green-100 text-green-700"
                : status.status === "VIEWED"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {status.status}
          </span>
        )}
      </div>

      {!status ? (
        <div>
          <p className="text-sm text-muted-foreground mb-4">
            Send this agreement for e-signature. Both parties will receive a
            link to review and sign the document electronically.
          </p>
          <button
            onClick={sendForSigning}
            disabled={loading}
            className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send for E-Signature"}
          </button>
        </div>
      ) : (
        <div>
          {/* Progress Steps */}
          <div className="flex items-center gap-2 mb-6">
            {steps.map((step, i) => (
              <div key={step.key} className="flex items-center gap-2 flex-1">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    i <= statusIndex
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {i <= statusIndex ? "✓" : i + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-xs font-medium ${
                      i <= statusIndex ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </p>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 ${
                      i < statusIndex ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="space-y-2 text-sm">
            {status.signerEmail && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sent to</span>
                <span className="font-medium">{status.signerEmail}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sent on</span>
              <span className="font-medium">
                {new Date(status.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
            {status.signedAt && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Signed on</span>
                <span className="font-medium text-green-600">
                  {new Date(status.signedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
            )}
          </div>

          {status.status !== "SIGNED" && (
            <div className="mt-4 pt-4 border-t">
              <p className="text-xs text-muted-foreground mb-3">
                Demo: Click below to simulate signing the document
              </p>
              <button
                onClick={completeSignature}
                disabled={loading}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              >
                {loading ? "Signing..." : "Sign Document (Demo)"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
