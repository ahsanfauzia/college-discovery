import { cn } from "@/lib/format";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "brand";
}

export function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variant === "brand"
          ? "bg-brand-50 text-brand-700"
          : "bg-ink-100 text-ink-600"
      )}
    >
      {children}
    </span>
  );
}
