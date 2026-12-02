const SKELETON_BASE = "animate-pulse rounded-md bg-offwhite/10";

export function BookingDetalleSkeleton() {
  return (
    <div aria-hidden className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite">
      <div className="mx-auto w-full max-w-[1300px] px-5 pb-20 pt-28 md:px-10 md:pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className={`${SKELETON_BASE} aspect-square lg:col-span-5`} />

          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="flex gap-2">
              <div className={`${SKELETON_BASE} h-5 w-28 rounded-sm`} />
              <div className={`${SKELETON_BASE} h-5 w-20 rounded-sm`} />
              <div className={`${SKELETON_BASE} h-5 w-24 rounded-sm`} />
            </div>
            <div className={`${SKELETON_BASE} h-16 w-full`} />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className={`${SKELETON_BASE} h-28 rounded-xl`} />
              <div className={`${SKELETON_BASE} h-28 rounded-xl`} />
            </div>
            <div className={`${SKELETON_BASE} h-11 w-56 rounded-lg`} />
          </div>
        </div>

        <div className={`${SKELETON_BASE} mt-14 rounded-2xl p-8`}>
          <div className="flex flex-col gap-3">
            <div className={`${SKELETON_BASE} h-4 w-32`} />
            <div className={`${SKELETON_BASE} h-7 w-64`} />
            <div className={`${SKELETON_BASE} h-4 w-full`} />
            <div className={`${SKELETON_BASE} h-4 w-full`} />
            <div className={`${SKELETON_BASE} h-4 w-2/3`} />
          </div>
        </div>
      </div>
    </div>
  );
}
