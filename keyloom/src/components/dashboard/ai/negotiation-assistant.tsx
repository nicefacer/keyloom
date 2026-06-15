"use client";

import { useState } from "react";

export function NegotiationAssistant({
  propertyPrice,
  askingMonthly,
}: {
  propertyPrice: number;
  askingMonthly: number;
}) {
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [budget, setBudget] = useState("");

  async function getSuggestions() {
    setLoading(true);
    try {
      const res = await fetch("/api/ai/negotiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyPrice,
          askingMonthly,
          buyerBudget: budget ? Number(budget) : undefined,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setSuggestion(data.content);
      } else {
        setSuggestion("Sorry, I couldn't generate suggestions right now.");
      }
    } catch {
      setSuggestion("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }

  if (suggestion) {
    return (
      <div className="rounded-2xl border border-primary/10 bg-white">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-xs">
              ✨
            </span>
            <h3 className="text-sm font-semibold">AI Negotiation Advisor</h3>
          </div>
          <button
            onClick={() => setSuggestion(null)}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Close
          </button>
        </div>
        <div className="p-4">
          <div
            className="prose prose-sm dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: formatMarkdown(suggestion) }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-primary/10 bg-white p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-xs">
          ✨
        </span>
        <h3 className="text-sm font-semibold">AI Negotiation Advisor</h3>
      </div>
      <p className="text-sm text-muted-foreground mb-3">
        Get AI-powered suggestions for fair offer terms based on the property details
        and your budget.
      </p>
      <div className="flex gap-2">
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          placeholder="Your monthly budget (optional)"
          className="flex-1 rounded-lg border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        <button
          onClick={getSuggestions}
          disabled={loading}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Get Suggestions"}
        </button>
      </div>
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
    .replace(/\|.*\|/gm, (match) => `<code class="text-xs">${match}</code>`)
    .replace(/✅/g, '<span class="text-green-600">✅</span>')
    .replace(/⚠️/g, '<span class="text-amber-500">⚠️</span>')
    .replace(/\n\n/g, '<br class="my-2" />')
    .replace(/\n/g, "<br />");
}
