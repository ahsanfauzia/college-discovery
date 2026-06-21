"use client";

import type { CollegeFilters } from "@/types/college";
import { cn } from "@/lib/format";

interface FilterPanelProps {
  filters: CollegeFilters;
  onChange: (filters: CollegeFilters) => void;
  states: string[];
  types: string[];
  resultCount: number;
  isLoading: boolean;
}

const FEE_CAPS = [
  { label: "Any fees", value: null },
  { label: "Under ₹2L", value: 200000 },
  { label: "Under ₹5L", value: 500000 },
  { label: "Under ₹10L", value: 1000000 },
];

const RATING_FLOORS = [
  { label: "Any rating", value: null },
  { label: "4.0+", value: 4.0 },
  { label: "4.3+", value: 4.3 },
  { label: "4.5+", value: 4.5 },
];

export function FilterPanel({
  filters,
  onChange,
  states,
  types,
  resultCount,
  isLoading,
}: FilterPanelProps) {
  function update<K extends keyof CollegeFilters>(key: K, value: CollegeFilters[K]) {
    onChange({ ...filters, [key]: value });
  }

  const hasActiveFilters =
    filters.state !== "All" ||
    filters.type !== "All" ||
    filters.maxFees != null ||
    filters.minRating != null ||
    filters.query !== "";

  return (
    <div className="rounded-xl border border-ink-100 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-ink-800">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={() =>
              onChange({
                query: "",
                state: "All",
                type: "All",
                maxFees: null,
                minRating: null,
                sortBy: filters.sortBy,
              })
            }
            className="text-xs font-medium text-brand-600 hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      <p className="mt-1 text-xs text-ink-400" aria-live="polite">
        {isLoading ? "Searching…" : `${resultCount} college${resultCount === 1 ? "" : "s"} found`}
      </p>

      {/* Search */}
      <div className="mt-4">
        <label htmlFor="search" className="mb-1.5 block text-xs font-medium text-ink-500">
          Search by name or city
        </label>
        <div className="relative">
          <input
            id="search"
            type="text"
            value={filters.query}
            onChange={(e) => update("query", e.target.value)}
            placeholder="e.g. IIT, Mumbai, BITS..."
            className="w-full rounded-md border border-ink-200 px-3 py-2 text-sm placeholder:text-ink-300 focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400"
          />
          {filters.query && (
            <button
              onClick={() => update("query", "")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-300 hover:text-ink-500"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* State */}
      <div className="mt-4">
        <label htmlFor="state" className="mb-1.5 block text-xs font-medium text-ink-500">
          State
        </label>
        <select
          id="state"
          value={filters.state}
          onChange={(e) => update("state", e.target.value)}
          className="w-full rounded-md border border-ink-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400"
        >
          <option value="All">All states</option>
          {states.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Type */}
      <div className="mt-4">
        <p className="mb-1.5 text-xs font-medium text-ink-500">Type</p>
        <div className="flex gap-2">
          {["All", ...types].map((t) => (
            <button
              key={t}
              onClick={() => update("type", t as CollegeFilters["type"])}
              className={cn(
                "flex-1 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                filters.type === t
                  ? "border-brand-500 bg-brand-50 text-brand-700"
                  : "border-ink-200 text-ink-500 hover:border-ink-300"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Fees */}
      <div className="mt-4">
        <p className="mb-1.5 text-xs font-medium text-ink-500">Max fees</p>
        <div className="flex flex-wrap gap-2">
          {FEE_CAPS.map((cap) => (
            <button
              key={cap.label}
              onClick={() => update("maxFees", cap.value)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                filters.maxFees === cap.value
                  ? "border-brand-500 bg-brand-50 text-brand-700"
                  : "border-ink-200 text-ink-500 hover:border-ink-300"
              )}
            >
              {cap.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="mt-4">
        <p className="mb-1.5 text-xs font-medium text-ink-500">Minimum rating</p>
        <div className="flex flex-wrap gap-2">
          {RATING_FLOORS.map((floor) => (
            <button
              key={floor.label}
              onClick={() => update("minRating", floor.value)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                filters.minRating === floor.value
                  ? "border-brand-500 bg-brand-50 text-brand-700"
                  : "border-ink-200 text-ink-500 hover:border-ink-300"
              )}
            >
              {floor.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div className="mt-4">
        <label htmlFor="sort" className="mb-1.5 block text-xs font-medium text-ink-500">
          Sort by
        </label>
        <select
          id="sort"
          value={filters.sortBy}
          onChange={(e) => update("sortBy", e.target.value as CollegeFilters["sortBy"])}
          className="w-full rounded-md border border-ink-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400"
        >
          <option value="rating">Highest rated</option>
          <option value="fees-asc">Fees: Low to High</option>
          <option value="fees-desc">Fees: High to Low</option>
          <option value="name">Name (A–Z)</option>
        </select>
      </div>
    </div>
  );
}
