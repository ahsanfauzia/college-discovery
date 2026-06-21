export function StatCard({ label, value, sublabel }: { label: string; value: string; sublabel?: string }) {
  return (
    <div className="rounded-lg border border-ink-100 bg-ink-50/50 p-4">
      <p className="text-xs text-ink-400">{label}</p>
      <p className="mt-1 text-lg font-semibold text-ink-900">{value}</p>
      {sublabel && <p className="text-xs text-ink-400">{sublabel}</p>}
    </div>
  );
}
