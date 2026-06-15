"use client";

import { useState } from "react";

export function ContractExplainer({
  terms,
}: {
  terms: Record<string, unknown>;
}) {
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function explainContract() {
    setLoading(true);
    try {
      const res = await fetch("/api/ai/explain-contract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ terms }),
      });

      const data = await res.json();
      if (res.ok) {
        setExplanation(data.content);
      } else {
        setExplanation("Sorry, I couldn't explain this contract right now. Please try again.");
      }
    } catch {
      setExplanation("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {!explanation ? (
        <button
          onClick={explainContract}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg border bg-card px-4 py-2.5 text-sm font-medium hover:bg-muted transition-colors disabled:opacity-50"
        >
          <span>✨</span>
          {loading ? "Analyzing contract..." : "Explain This Contract"}
        </button>
      ) : (
        <div className="rounded-2xl border border-primary/10 bg-white">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-xs">
                ✨
              </span>
              <h3 className="text-sm font-semibold">AI Contract Explanation</h3>
            </div>
            <button
              onClick={() => setExplanation(null)}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Close
            </button>
          </div>
          <div className="p-4">
            <div
              className="prose prose-sm dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: formatMarkdown(explanation) }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function formatMarkdown(text: string): string {
  return text
    .replace(/### (.*?)$/gm, '<h4 class="font-semibold mt-3 mb-1">$1</h4>')
    .replace(/## (.*?)$/gm, '<h3 class="font-semibold mt-3 mb-1">$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/^\- (.*?)$/gm, '<li class="ml-4">$1</li>')
    .replace(/^\d+\. (.*?)$/gm, '<li class="ml-4 list-decimal">$1</li>')
    .replace(/\n\n/g, '<br class="my-2" />')
    .replace(/\n/g, "<br />");
}
