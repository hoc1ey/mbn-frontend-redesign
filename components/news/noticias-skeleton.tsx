export function NoticiasSkeleton() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="card-light flex flex-col overflow-hidden font-lato"
        >
          <div className="aspect-[16/10] animate-pulse bg-slate-ink/10" />
          <div className="flex flex-1 flex-col p-5">
            <div className="h-3 w-40 animate-pulse rounded bg-slate-ink/10" />
            <div className="mt-4 h-6 w-56 animate-pulse rounded bg-slate-ink/10" />
            <div className="mt-4 h-3 w-full animate-pulse rounded bg-slate-ink/10" />
            <div className="mt-2 h-3 w-3/4 animate-pulse rounded bg-slate-ink/10" />
          </div>
        </div>
      ))}
    </div>
  );
}
