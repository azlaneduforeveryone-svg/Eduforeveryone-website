// Grey placeholder rows shown while data loads. `label` is read out by screen readers.
export default function SkeletonRows({ rows = 5, label, className = "" }: { rows?: number; label: string; className?: string }) {
  return (
    <div role="status" className={`space-y-3 ${className}`}>
      <span className="sr-only">{label}</span>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} aria-hidden="true" className="flex items-center gap-4 rounded-xl border border-efe-line p-4 motion-safe:animate-pulse">
          <div className="h-10 w-10 flex-shrink-0 rounded-full bg-efe-line" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 w-2/3 rounded bg-efe-line" />
            <div className="h-3 w-1/3 rounded bg-efe-line" />
          </div>
        </div>
      ))}
    </div>
  );
}
