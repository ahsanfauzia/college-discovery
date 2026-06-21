"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useAsync } from "@/lib/use-async";
import { fetchCollegeById } from "@/lib/api";
import { DetailPageSkeleton } from "@/components/skeletons";
import { ErrorState } from "@/components/state-messages";
import { Badge } from "@/components/badge";
import { Rating } from "@/components/rating";
import { Tabs } from "@/components/tabs";
import { StatCard } from "@/components/stat-card";
import { ReviewCard } from "@/components/review-card";
import { formatFeeRange, formatINR } from "@/lib/format";
import { useCompareStore, MAX_COMPARE_ITEMS } from "@/lib/compare-store";

export default function CollegeDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { data: college, status, error, refetch } = useAsync(
    () => fetchCollegeById(params.id),
    [params.id]
  );

  const isSelected = useCompareStore((s) => (college ? s.isSelected(college.id) : false));
  const canAddMore = useCompareStore((s) => s.canAddMore());
  const toggleCollege = useCompareStore((s) => s.toggleCollege);

  if (status === "loading" || status === "idle") {
    return <DetailPageSkeleton />;
  }

  if (status === "error") {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <ErrorState
          title="Couldn't load this college"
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

  if (!college) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <ErrorState
          title="College not found"
          description="This college may have been removed or the link is incorrect."
          action={
            <Link
              href="/colleges"
              className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
            >
              Back to explore
            </Link>
          }
        />
      </div>
    );
  }

  const compareDisabled = !isSelected && !canAddMore;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        onClick={() => router.back()}
        className="mb-4 text-sm text-ink-400 hover:text-ink-700"
      >
        ← Back
      </button>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-ink-50 text-3xl">
            {college.logo}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-ink-900">{college.name}</h1>
            <p className="mt-1 text-sm text-ink-500">
              {college.city}, {college.state} · Established {college.establishedYear}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Rating value={college.rating} reviewCount={college.reviewCount} />
              {college.tags.map((tag) => (
                <Badge key={tag} variant="brand">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={() => toggleCollege(college.id)}
          disabled={compareDisabled}
          className={`shrink-0 rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
            isSelected
              ? "border-brand-500 bg-brand-50 text-brand-700"
              : compareDisabled
              ? "cursor-not-allowed border-ink-100 text-ink-300"
              : "border-ink-200 text-ink-700 hover:border-brand-300 hover:text-brand-600"
          }`}
        >
          {isSelected
            ? "✓ Added to compare"
            : compareDisabled
            ? `Limit ${MAX_COMPARE_ITEMS} reached`
            : "+ Add to compare"}
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Fees" value={formatFeeRange(college.fees.min, college.fees.max)} />
        <StatCard label="Avg. package" value={formatINR(college.placements.averagePackage)} />
        <StatCard label="Placement rate" value={`${college.placements.placementRate}%`} />
        <StatCard label="Type" value={college.type} />
      </div>

      <div className="mt-8">
        <Tabs
          tabs={[
            {
              id: "overview",
              label: "Overview",
              content: <p className="text-sm leading-relaxed text-ink-600">{college.overview}</p>,
            },
            {
              id: "courses",
              label: "Courses",
              content: (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-ink-100 text-xs text-ink-400">
                        <th className="py-2 font-medium">Course</th>
                        <th className="py-2 font-medium">Duration</th>
                        <th className="py-2 font-medium">Fees</th>
                        <th className="py-2 font-medium">Seats</th>
                      </tr>
                    </thead>
                    <tbody>
                      {college.courses.map((course) => (
                        <tr key={course.name} className="border-b border-ink-50">
                          <td className="py-3 font-medium text-ink-800">{course.name}</td>
                          <td className="py-3 text-ink-500">{course.duration}</td>
                          <td className="py-3 text-ink-500">{formatINR(course.fees)}</td>
                          <td className="py-3 text-ink-500">{course.seats}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ),
            },
            {
              id: "placements",
              label: "Placements",
              content: (
                <div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <StatCard
                      label="Average package"
                      value={formatINR(college.placements.averagePackage)}
                      sublabel={`${college.placements.year} batch`}
                    />
                    <StatCard
                      label="Median package"
                      value={formatINR(college.placements.medianPackage)}
                    />
                    <StatCard
                      label="Highest package"
                      value={formatINR(college.placements.highestPackage)}
                    />
                    <StatCard
                      label="Placement rate"
                      value={`${college.placements.placementRate}%`}
                    />
                  </div>
                  <div className="mt-5">
                    <p className="mb-2 text-xs font-medium text-ink-500">Top recruiters</p>
                    <div className="flex flex-wrap gap-2">
                      {college.placements.topRecruiters.map((r) => (
                        <Badge key={r}>{r}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ),
            },
            {
              id: "reviews",
              label: `Reviews (${college.reviews.length})`,
              content: (
                <div className="space-y-3">
                  {college.reviews.length === 0 ? (
                    <p className="text-sm text-ink-400">No reviews yet for this college.</p>
                  ) : (
                    college.reviews.map((review) => <ReviewCard key={review.id} review={review} />)
                  )}
                </div>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}
