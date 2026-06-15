"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState, useTransition } from "react";

interface FilterOption {
  label: string;
  value: string;
}

interface SearchFilterBarProps {
  placeholder?: string;
  filterKey?: string;
  filterOptions?: FilterOption[];
  filterLabel?: string;
}

export function SearchFilterBar({
  placeholder = "Search...",
  filterKey = "status",
  filterOptions,
  filterLabel = "Filter",
}: SearchFilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentQuery = searchParams.get("q") || "";
  const currentFilter = searchParams.get(filterKey) || "";
  const [query, setQuery] = useState(currentQuery);

  function updateParams(newQuery: string, newFilter: string) {
    const params = new URLSearchParams();
    if (newQuery) params.set("q", newQuery);
    if (newFilter) params.set(filterKey, newFilter);
    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`);
    });
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    updateParams(query, currentFilter);
  }

  function handleFilterChange(value: string) {
    updateParams(query, value === currentFilter ? "" : value);
  }

  return (
    <div className="mb-6 space-y-3">
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full rounded-lg border bg-background py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
        >
          {isPending ? "..." : "Search"}
        </button>
        {(currentQuery || currentFilter) && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              updateParams("", "");
            }}
            className="rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted transition"
          >
            Clear
          </button>
        )}
      </form>

      {filterOptions && filterOptions.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            {filterLabel}:
          </span>
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleFilterChange(opt.value)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                currentFilter === opt.value
                  ? "bg-primary text-primary-foreground"
                  : "border bg-card hover:bg-muted"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
