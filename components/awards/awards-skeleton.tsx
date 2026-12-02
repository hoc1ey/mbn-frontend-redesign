export function AwardsSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1400px] px-5 pb-20 pt-28 md:px-10 md:pt-12">
      <div className="flex flex-col items-center border-b border-offwhite/10 pb-8">
        <div className="h-4 w-32 animate-pulse rounded bg-offwhite/10" />
        <div className="h-12 w-80 animate-pulse rounded bg-offwhite/10 font-lato md:h-16" />
        <div className="mt-4 h-4 w-96 max-w-full animate-pulse rounded bg-offwhite/5" />
      </div>
      <div className="mt-12 flex justify-center">
        <div className="h-12 w-full max-w-4xl animate-pulse rounded-full bg-black/60" />
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <div
            key={index}
            className="aspect-video animate-pulse rounded-xl bg-offwhite/5"
          />
        ))}
      </div>
    </div>
  );
}
