"use client";

import { useState } from "react";

export function GenerateStatement({
  agreementId,
  propertyTitle,
}: {
  agreementId: string;
  propertyTitle: string;
}) {
  const [loading, setLoading] = useState(false);

  async function downloadStatement() {
    setLoading(true);
    try {
      const res = await fetch("/api/payments/statement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agreementId }),
      });

      if (res.ok) {
        const data = await res.json();
        const blob = new Blob([data.statement], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `statement-${propertyTitle.replace(/\s+/g, "-").toLowerCase()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={downloadStatement}
      disabled={loading}
      className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-muted disabled:opacity-50"
    >
      {loading ? "Generating..." : "Download Statement"}
    </button>
  );
}
