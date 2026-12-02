const SKELETON_BASE = "animate-pulse rounded-md bg-offwhite/10";

export function BookingSkeleton() {
  return (
    <div aria-hidden className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite">
      <div className="mx-auto w-full max-w-[1400px] px-5 pb-16 pt-28 md:px-10 md:pt-12">
        <div className="flex flex-col gap-6 border-b border-offwhite/10 pb-6 md:flex-row md:items-end md:justify-between">
          <div className={`${SKELETON_BASE} h-12 w-72 md:h-16`} />
          <div className={`${SKELETON_BASE} h-10 w-full md:w-72`} />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className={`${SKELETON_BASE} h-8 w-24`} />
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="overflow-hidden rounded-xl border border-offwhite/10 bg-black/40">
              <div className={`${SKELETON_BASE} aspect-square rounded-b-none border-b border-offwhite/5`} />
              <div className="flex flex-col gap-2 p-5">
                <div className={`${SKELETON_BASE} h-3 w-20`} />
                <div className={`${SKELETON_BASE} h-6 w-40`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
