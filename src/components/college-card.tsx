"use client";

import Link from "next/link";
import type { College } from "@/types/college";
import { Badge } from "@/components/badge";
import { Rating } from "@/components/rating";
import { formatFeeRange } from "@/lib/format";
import { useCompareStore, MAX_COMPARE_ITEMS } from "@/lib/compare-store";

export function CollegeCard({ college }: { college: College }) {
  const isSelected = useCompareStore((s) => s.isSelected(college.id));
  const canAddMore = useCompareStore((s) => s.canAddMore());
  const toggleCollege = useCompareStore((s) => s.toggleCollege);

  const compareDisabled = !isSelected && !canAddMore;

  return (
    <div className="group relative flex flex-col rounded-xl border border-ink-100 bg-white p-5 transition-shadow hover:shadow-md">
      <Link href={`/colleges/${college.id}`} className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-ink-50 text-2xl">
          {college.logo}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-ink-900 group-hover:text-brand-600">
            {college.shortName}
          </h3>
          <p className="text-sm text-ink-400">
            {college.city}, {college.state}
          </p>
        </div>
      </Link>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {college.tags.slice(0, 2).map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <p className="text-xs text-ink-400">Fees</p>
          <p className="font-medium text-ink-800">
            {formatFeeRange(college.fees.min, college.fees.max)}
          </p>
        </div>
        <div>
          <p className="text-xs text-ink-400">Rating</p>
          <Rating value={college.rating} size="sm" />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-ink-100 pt-3">
        <label
          className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
            isSelected
              ? "border-brand-500 bg-brand-50 text-brand-700"
              : compareDisabled
              ? "cursor-not-allowed border-ink-100 text-ink-300"
              : "border-ink-200 text-ink-600 hover:border-brand-300 hover:text-brand-600"
          }`}
        >
          <input
            type="checkbox"
            className="sr-only"
            checked={isSelected}
            disabled={compareDisabled}
            onChange={() => toggleCollege(college.id)}
            aria-label={`Add ${college.shortName} to compare`}
          />
          {isSelected
            ? "Added to compare"
            : compareDisabled
            ? `Limit ${MAX_COMPARE_ITEMS} reached`
            : "Add to compare"}
        </label>
        <Link
          href={`/colleges/${college.id}`}
          className="rounded-md px-3 py-2 text-xs font-medium text-brand-600 hover:bg-brand-50"
        >
          View details →
        </Link>
      </div>
    </div>
  );
}
