export default function LoadingCatalogo() {
  return (
    <div className="min-h-screen bg-obsidian text-offwhite">
      <main className="mx-auto w-full max-w-[1400px] px-5 pb-16 pt-28 md:px-10 md:pt-12">
        <div className="flex flex-col gap-6 border-b border-offwhite/10 pb-6 md:flex-row md:items-end md:justify-between">
          <div className="h-12 w-80 animate-pulse rounded bg-offwhite/10 font-lato md:h-16" />
          <div className="flex gap-3">
            <div className="h-10 w-36 animate-pulse rounded-sm bg-offwhite/10" />
            <div className="h-10 w-36 animate-pulse rounded-sm bg-offwhite/10" />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Cargando lanzamientos">
          {Array.from({ length: 9 }).map((_, index) => (
            <div
              key={index}
              className="aspect-square animate-pulse rounded-md bg-offwhite/5"
            />
          ))}
        </div>
      </main>
    </div>
  );
}
