import {
  FaFacebookF,
  FaInstagram,
  FaSpotify,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { LuExternalLink } from "react-icons/lu";

const SOCIAL_STYLES: Record<
  string,
  { icon: React.ReactNode; hover: string; label: string }
> = {
  instagram: {
    icon: <FaInstagram className="size-4" />,
    hover: "hover:border-[#E1306C] hover:text-[#E1306C] hover:bg-white/5",
    label: "Instagram",
  },
  youtube: {
    icon: <FaYoutube className="size-4" />,
    hover: "hover:border-[#ff0000] hover:text-[#ff0000] hover:bg-white/5",
    label: "YouTube",
  },
  facebook: {
    icon: <FaFacebookF className="size-4" />,
    hover: "hover:border-[#1877f2] hover:text-[#1877f2] hover:bg-white/5",
    label: "Facebook",
  },
  tiktok: {
    icon: <FaTiktok className="size-4" />,
    hover: "hover:border-white hover:text-white hover:bg-white/5",
    label: "TikTok",
  },
  spotify: {
    icon: <FaSpotify className="size-4" />,
    hover: "hover:border-[#40824b] hover:text-[#40824b] hover:bg-white/5",
    label: "Escuchar en Spotify",
  },
};

interface ArtistaRedesProps {
  urlRedes: Record<string, string>;
  centered?: boolean;
}

export function ArtistaRedes({ urlRedes, centered = false }: ArtistaRedesProps) {
  const entries = Object.entries(urlRedes).filter(([, url]) => Boolean(url));

  return (
    <div
      className={`flex h-full flex-col justify-between rounded-2xl border border-offwhite/75 bg-black/40 p-8 shadow-sm lg:col-span-6 ${centered ? "lg:col-start-4" : ""}`}
    >
      <div>
        <span className="eyebrow font-bold uppercase tracking-wider text-gold">
          Comunidad &amp; Media
        </span>
        <h3 className="display-xl mt-2 text-3xl uppercase text-offwhite md:text-4xl">
          Mantente cerca.
        </h3>
        <p className="mt-2 text-xs text-offwhite/70 md:text-sm">
          Sigue las plataformas oficiales para enterarte de nuevos lanzamientos y fechas en vivo.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {entries.map(([key, url]) => {
            const style = SOCIAL_STYLES[key] ?? {
              icon: <LuExternalLink className="size-4" />,
              hover: "hover:border-gold hover:text-gold hover:bg-white/5",
              label: key.charAt(0).toUpperCase() + key.slice(1),
            };
            return (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2.5 rounded-lg border border-offwhite/10 p-3 text-xs font-semibold text-offwhite/80 transition-colors ${style.hover}`}
              >
                {style.icon}
                <span>{style.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
