import Link from "next/link";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-ink-900 sm:text-4xl">
        Pick a college using evidence, not guesswork.
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-ink-500">
        Search hundreds of colleges, filter by fees and rating, and compare placements
        side-by-side before you decide.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link
          href="/colleges"
          className="rounded-md bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700"
        >
          Explore colleges
        </Link>
        <Link
          href="/compare"
          className="rounded-md border border-ink-200 px-5 py-2.5 text-sm font-medium text-ink-700 hover:border-ink-300"
        >
          Compare colleges
        </Link>
      </div>
    </div>
  );
}
