import { cn } from "@/lib/format";

interface RatingProps {
  value: number;
  reviewCount?: number;
  size?: "sm" | "md";
}

export function Rating({ value, reviewCount, size = "md" }: RatingProps) {
  const color =
    value >= 4.3 ? "text-signal-good" : value >= 3.5 ? "text-ink-700" : "text-signal-warn";

  return (
    <div className="flex items-center gap-1.5">
      <span
        className={cn(
          "flex items-center justify-center rounded-md font-semibold",
          color,
          size === "sm" ? "px-1.5 py-0.5 text-xs" : "px-2 py-1 text-sm"
        )}
        style={{ backgroundColor: "rgba(26,127,78,0.08)" }}
      >
        ★ {value.toFixed(1)}
      </span>
      {reviewCount != null && (
        <span className="text-xs text-ink-400">{reviewCount.toLocaleString()} reviews</span>
      )}
    </div>
  );
}
