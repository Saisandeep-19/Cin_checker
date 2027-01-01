
interface EmptyStateProps {
  title?: string;
  description?: string;
}

export default function EmptyState({
  title = "No identifiers yet",
  description = "Paste CINs or LLPINs above to see validation results.",
}: EmptyStateProps) {
  return (
    <section
      aria-labelledby="empty-state-title"
      className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center sm:px-5 sm:py-12"
    >
      <div
        aria-hidden="true"
        className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-xl font-semibold text-blue-600"
      >
        ?
      </div>

      <h2
        id="empty-state-title"
        className="mt-4 text-base font-semibold text-slate-800"
      >
        {title}
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
        {description}
      </p>
    </section>
  );
}
