"use client";

import { useState } from "react";
import { useAsync } from "@/lib/use-async";
import { fetchColleges, DEFAULT_FILTERS } from "@/lib/api";
import { useDebouncedValue } from "@/lib/use-debounced-value";
import { useCompareStore, MAX_COMPARE_ITEMS } from "@/lib/compare-store";

export function CollegePicker({ slotIndex }: { slotIndex: number }) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 250);
  const toggleCollege = useCompareStore((s) => s.toggleCollege);
  const selectedIds = useCompareStore((s) => s.selectedIds);

  const { data, status } = useAsync(
    () =>
      fetchColleges({
        filters: { ...DEFAULT_FILTERS, query: debouncedQuery },
        page: 1,
        pageSize: 5,
      }),
    [debouncedQuery]
  );

  const results = (data?.items ?? []).filter((c) => !selectedIds.includes(c.id));

  return (
    <div className="flex h-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-ink-200 bg-ink-50/30 p-6">
      <p className="mb-3 text-sm font-medium text-ink-400">
        Add college {slotIndex} of {MAX_COMPARE_ITEMS}
      </p>
      <div className="w-full max-w-xs">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search college name…"
          className="w-full rounded-md border border-ink-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400"
        />
        {query && (
          <div className="mt-2 max-h-56 overflow-y-auto rounded-md border border-ink-100 bg-white shadow-sm">
            {status === "loading" && (
              <p className="px-3 py-2 text-xs text-ink-400">Searching…</p>
            )}
            {status === "success" && results.length === 0 && (
              <p className="px-3 py-2 text-xs text-ink-400">No matches found.</p>
            )}
            {results.map((college) => (
              <button
                key={college.id}
                onClick={() => {
                  toggleCollege(college.id);
                  setQuery("");
                }}
                className="block w-full px-3 py-2 text-left text-sm text-ink-700 hover:bg-brand-50"
              >
                <span className="font-medium">{college.shortName}</span>
                <span className="ml-1 text-xs text-ink-400">
                  · {college.city}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
