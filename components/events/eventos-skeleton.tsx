export function EventosSkeleton() {
  return (
    <div className="mt-12 space-y-12">
      {Array.from({ length: 2 }).map((_, index) => (
        <div
          key={index}
          className="flex overflow-hidden rounded-xl border border-slate-ink/10 bg-white shadow-sm"
        >
          <div className="hidden h-80 w-1/2 animate-pulse bg-slate-ink/10 md:block" />
          <div className="h-60 w-full animate-pulse bg-slate-ink/10 md:h-80 md:w-1/2" />
        </div>
      ))}
    </div>
  );
}
