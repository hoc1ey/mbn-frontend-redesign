import { buildVideoEmbedUrl } from "@/helpers/awards/helper-video-embed";

interface AwardsVideoProps {
  videoEnlace: string | null;
  anio: number;
}

export function AwardsVideo({ videoEnlace, anio }: AwardsVideoProps) {
  const embedUrl = buildVideoEmbedUrl(videoEnlace);

  if (!embedUrl) {
    return null;
  }

  return (
    <div className="mx-auto mt-12 w-full max-w-4xl">
      <div className="aspect-video overflow-hidden rounded-xl border border-offwhite/10 bg-black/60 shadow-md">
        <iframe
          src={embedUrl}
          title={`Video oficial de la gala MBN Awards ${anio}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="size-full"
        />
      </div>
    </div>
  );
}
