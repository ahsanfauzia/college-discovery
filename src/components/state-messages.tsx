interface StateMessageProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, action }: StateMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-ink-200 bg-white px-6 py-16 text-center">
      <div className="mb-3 text-3xl">🔍</div>
      <h3 className="text-base font-semibold text-ink-800">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-ink-400">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ErrorState({ title, description, action }: StateMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-signal-bad/20 bg-red-50 px-6 py-16 text-center">
      <div className="mb-3 text-3xl">⚠️</div>
      <h3 className="text-base font-semibold text-signal-bad">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-ink-500">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
