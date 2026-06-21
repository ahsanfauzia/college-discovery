"use client";

import Link from "next/link";
import { useAsync } from "@/lib/use-async";
import { fetchCollegesByIds } from "@/lib/api";
import { useCompareStore, MAX_COMPARE_ITEMS } from "@/lib/compare-store";
import { CollegePicker } from "@/components/college-picker";
import { EmptyState, ErrorState } from "@/components/state-messages";
import { Rating } from "@/components/rating";
import { formatFeeRange, formatINR } from "@/lib/format";

export default function ComparePage() {
  const selectedIds = useCompareStore((s) => s.selectedIds);
  const clearAll = useCompareStore((s) => s.clearAll);
  const removeCollege = useCompareStore((s) => s.removeCollege);

  const idsKey = selectedIds.join(",");
  const {
    data: colleges,
    status,
    error,
    refetch,
  } = useAsync(() => fetchCollegesByIds(selectedIds), [idsKey]);

  if (selectedIds.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          title="No colleges selected for comparison"
          description="Add up to 3 colleges from the explore page to compare fees, placements, ratings, and location side-by-side."
          action={
            <Link
              href="/colleges"
              className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
            >
              Browse colleges
            </Link>
          }
        />
      </div>
    );
  }

  if (status === "loading" || status === "idle") {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="h-8 w-48 animate-pulse rounded bg-ink-100" />
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {selectedIds.map((id) => (
            <div key={id} className="h-64 animate-pulse rounded-xl bg-ink-100" />
          ))}
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <ErrorState
          title="Couldn't load comparison"
          description={error ?? "Something went wrong."}
          action={
            <button
              onClick={refetch}
              className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
            >
              Try again
            </button>
          }
        />
      </div>
    );
  }

  const list = colleges ?? [];
  const emptySlots = MAX_COMPARE_ITEMS - list.length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-900">Compare colleges</h1>
          <p className="mt-1 text-sm text-ink-500">
            Comparing {list.length} of {MAX_COMPARE_ITEMS} colleges.
          </p>
        </div>
        {list.length > 0 && (
          <button
            onClick={clearAll}
            className="text-sm font-medium text-ink-400 hover:text-signal-bad"
          >
            Clear all
          </button>
        )}
      </div>

      <div
        className="mt-6 grid gap-4"
        style={{ gridTemplateColumns: `repeat(${MAX_COMPARE_ITEMS}, minmax(0, 1fr))` }}
      >
        {list.map((college) => (
          <div key={college.id} className="rounded-xl border border-ink-100 bg-white p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{college.logo}</span>
                <div>
                  <Link
                    href={`/colleges/${college.id}`}
                    className="font-semibold text-ink-900 hover:text-brand-600"
                  >
                    {college.shortName}
                  </Link>
                  <p className="text-xs text-ink-400">
                    {college.city}, {college.state}
                  </p>
                </div>
              </div>
              <button
                onClick={() => removeCollege(college.id)}
                aria-label={`Remove ${college.shortName} from comparison`}
                className="text-ink-300 hover:text-signal-bad"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
        {Array.from({ length: emptySlots }).map((_, i) => (
          <CollegePicker key={`empty-${i}`} slotIndex={list.length + i + 1} />
        ))}
      </div>

      {list.length >= 1 && (
        <div className="mt-6 overflow-x-auto rounded-xl border border-ink-100 bg-white">
          <table className="w-full text-left text-sm">
            <tbody>
              <ComparisonRow label="Fees" colleges={list}>
                {(c) => formatFeeRange(c.fees.min, c.fees.max)}
              </ComparisonRow>
              <ComparisonRow label="Rating" colleges={list}>
                {(c) => <Rating value={c.rating} reviewCount={c.reviewCount} size="sm" />}
              </ComparisonRow>
              <ComparisonRow label="Location" colleges={list}>
                {(c) => `${c.city}, ${c.state}`}
              </ComparisonRow>
              <ComparisonRow label="Avg. package" colleges={list}>
                {(c) => formatINR(c.placements.averagePackage)}
              </ComparisonRow>
              <ComparisonRow label="Highest package" colleges={list}>
                {(c) => formatINR(c.placements.highestPackage)}
              </ComparisonRow>
              <ComparisonRow label="Placement rate" colleges={list}>
                {(c) => `${c.placements.placementRate}%`}
              </ComparisonRow>
              <ComparisonRow label="Type" colleges={list}>
                {(c) => c.type}
              </ComparisonRow>
              <ComparisonRow label="Established" colleges={list}>
                {(c) => c.establishedYear.toString()}
              </ComparisonRow>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function ComparisonRow({
  label,
  colleges,
  children,
}: {
  label: string;
  colleges: Awaited<ReturnType<typeof fetchCollegesByIds>>;
  children: (college: Awaited<ReturnType<typeof fetchCollegesByIds>>[number]) => React.ReactNode;
}) {
  return (
    <tr className="border-b border-ink-50 last:border-0">
      <th className="w-40 bg-ink-50/50 px-4 py-3 text-xs font-medium text-ink-500">{label}</th>
      {colleges.map((college) => (
        <td key={college.id} className="px-4 py-3 text-ink-700">
          {children(college)}
        </td>
      ))}
    </tr>
  );
}
