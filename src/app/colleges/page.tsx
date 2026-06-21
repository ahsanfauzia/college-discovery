"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CollegeCard } from "@/components/college-card";
import { FilterPanel } from "@/components/filter-panel";
import { CollegeGridSkeleton } from "@/components/skeletons";
import { EmptyState, ErrorState } from "@/components/state-messages";
import { DEFAULT_FILTERS, fetchColleges, fetchFacets } from "@/lib/api";
import { useDebouncedValue } from "@/lib/use-debounced-value";
import type { College, CollegeFilters } from "@/types/college";

const PAGE_SIZE = 6;

export default function CollegesPage() {
  const [filters, setFilters] = useState<CollegeFilters>(DEFAULT_FILTERS);
  const debouncedQuery = useDebouncedValue(filters.query, 300);
  const effectiveFilters = { ...filters, query: debouncedQuery };

  const [items, setItems] = useState<College[]>([]);
  const [page, setPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [status, setStatus] = useState<"loading" | "loading-more" | "success" | "error">(
    "loading"
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [facets, setFacets] = useState<{ states: string[]; types: string[] }>({
    states: [],
    types: [],
  });

  const requestIdRef = useRef(0);
  const filtersKey = JSON.stringify(effectiveFilters);

  // Load filter facets once
  useEffect(() => {
    fetchFacets().then(setFacets).catch(() => {
      /* facets are non-critical; filter UI just shows fewer options */
    });
  }, []);

  // Reset to page 1 whenever filters change, then fetch
  useEffect(() => {
    const thisRequestId = ++requestIdRef.current;
    setStatus("loading");
    setErrorMessage(null);

    fetchColleges({ filters: effectiveFilters, page: 1, pageSize: PAGE_SIZE })
      .then((result) => {
        if (requestIdRef.current !== thisRequestId) return;
        setItems(result.items);
        setPage(result.page);
        setTotalItems(result.totalItems);
        setHasMore(result.hasMore);
        setStatus("success");
      })
      .catch((err: unknown) => {
        if (requestIdRef.current !== thisRequestId) return;
        setErrorMessage(err instanceof Error ? err.message : "Couldn't load colleges.");
        setStatus("error");
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersKey]);

  const loadMore = useCallback(() => {
    if (status === "loading-more" || !hasMore) return;
    const thisRequestId = ++requestIdRef.current;
    setStatus("loading-more");

    fetchColleges({ filters: effectiveFilters, page: page + 1, pageSize: PAGE_SIZE })
      .then((result) => {
        if (requestIdRef.current !== thisRequestId) return;
        setItems((prev) => [...prev, ...result.items]);
        setPage(result.page);
        setHasMore(result.hasMore);
        setStatus("success");
      })
      .catch((err: unknown) => {
        if (requestIdRef.current !== thisRequestId) return;
        setErrorMessage(err instanceof Error ? err.message : "Couldn't load more colleges.");
        setStatus("error");
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersKey, page, hasMore, status]);

  // Infinite scroll via IntersectionObserver
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-ink-900">Explore colleges</h1>
        <p className="mt-1 text-sm text-ink-500">
          Search and filter to find colleges that fit your budget and goals.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <FilterPanel
            filters={filters}
            onChange={setFilters}
            states={facets.states}
            types={facets.types}
            resultCount={totalItems}
            isLoading={status === "loading"}
          />
        </aside>

        <div>
          {status === "loading" && <CollegeGridSkeleton count={PAGE_SIZE} />}

          {status === "error" && (
            <ErrorState
              title="Couldn't load colleges"
              description={errorMessage ?? "Something went wrong while fetching data."}
              action={
                <button
                  onClick={() => setFilters({ ...filters })}
                  className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
                >
                  Try again
                </button>
              }
            />
          )}

          {status !== "loading" && status !== "error" && items.length === 0 && (
            <EmptyState
              title="No colleges match your filters"
              description="Try widening your fee range, removing the rating filter, or searching a different city."
              action={
                <button
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                  className="rounded-md border border-ink-200 px-4 py-2 text-sm font-medium text-ink-700 hover:border-ink-300"
                >
                  Reset filters
                </button>
              }
            />
          )}

          {items.length > 0 && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {items.map((college) => (
                  <CollegeCard key={college.id} college={college} />
                ))}
              </div>

              {/* Infinite scroll sentinel + manual fallback button */}
              <div ref={sentinelRef} className="mt-6 flex justify-center">
                {status === "loading-more" && (
                  <p className="text-sm text-ink-400">Loading more colleges…</p>
                )}
                {status === "success" && hasMore && (
                  <button
                    onClick={loadMore}
                    className="rounded-md border border-ink-200 px-4 py-2 text-sm font-medium text-ink-700 hover:border-ink-300"
                  >
                    Load more
                  </button>
                )}
                {status === "success" && !hasMore && items.length > 0 && (
                  <p className="text-sm text-ink-300">You've reached the end of the results.</p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
