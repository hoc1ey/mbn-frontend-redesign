import Image from "next/image";

import type { SpecialEventItem } from "@/interfaces/events/interface-event";

const MAX_COLLAGE_PHOTOS = 5;
const FEATURE_SIZES =
  "(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 800px";
const SMALL_SIZES =
  "(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px";

interface CollagePhotoProps {
  photo: string;
  title: string;
  index: number;
  className?: string;
  sizes?: string;
}

function CollagePhoto({
  photo,
  title,
  index,
  className = "",
  sizes = SMALL_SIZES,
}: CollagePhotoProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-offwhite/10 bg-black/40 ${className}`}
    >
      <Image
        src={photo}
        alt={`Collage del evento ${title} — foto ${index + 1}`}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-90"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
}

interface EventoEspecialCollageProps {
  event: SpecialEventItem;
}

export function EventoEspecialCollage({ event }: EventoEspecialCollageProps) {
  const photos = event.collagePhotos.slice(0, MAX_COLLAGE_PHOTOS);

  if (photos.length === 0) {
    return null;
  }

  if (photos.length === 1) {
    return (
      <section className="mt-10">
        <CollagePhoto
          photo={photos[0]}
          title={event.title}
          index={0}
          className="aspect-video"
          sizes="(max-width: 1200px) 100vw, 1200px"
        />
      </section>
    );
  }

  if (photos.length === 2 || photos.length === 4) {
    const columns = photos.length === 2 ? "md:grid-cols-2" : "sm:grid-cols-2";

    return (
      <section className="mt-10">
        <div className={`grid grid-cols-1 gap-4 ${columns}`}>
          {photos.map((photo, index) => (
            <CollagePhoto
              key={`${photo}-${index}`}
              photo={photo}
              title={event.title}
              index={index}
              className="aspect-[4/3]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ))}
        </div>
      </section>
    );
  }

  const isFivePhotos = photos.length === 5;

  return (
    <section className="mt-10">
      <div
        className={`grid grid-cols-1 gap-4 md:grid-rows-2 ${
          isFivePhotos
            ? "md:h-[560px] md:grid-cols-4"
            : "md:h-[520px] md:grid-cols-3"
        }`}
      >
        {photos.map((photo, index) => {
          const isFeature = index === 0;

          return (
            <CollagePhoto
              key={`${photo}-${index}`}
              photo={photo}
              title={event.title}
              index={index}
              className={`aspect-[4/3] md:aspect-auto md:h-full ${
                isFeature ? "md:col-span-2 md:row-span-2" : ""
              }`}
              sizes={isFeature ? FEATURE_SIZES : SMALL_SIZES}
            />
          );
        })}
      </div>
    </section>
  );
}
