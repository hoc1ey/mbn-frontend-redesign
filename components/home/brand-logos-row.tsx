import Image from "next/image";
import Link from "next/link";
import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import type { IconType } from "react-icons";

import { SOCIAL_LINKS } from "@/consts/layout/const-socials";
import type {
  LogoMarcaItem,
  PatrocinadorItem,
} from "@/interfaces/inicio/interface-inicio";

const SOCIAL_ICONS: { label: string; icon: IconType; color: string }[] = [
  { label: "Facebook", icon: FaFacebook, color: "text-[#1877f2]" },
  { label: "Instagram", icon: FaInstagram, color: "text-[#E1306C]" },
  { label: "TikTok", icon: FaTiktok, color: "text-white" },
  { label: "YouTube", icon: FaYoutube, color: "text-[#ff0000]" },
  { label: "X (Twitter)", icon: FaXTwitter, color: "text-white" },
];

interface BrandLogosRowProps {
  logos: LogoMarcaItem[];
  patrocinadores: PatrocinadorItem[];
}

function BrandLogoLink({ logo }: { logo: LogoMarcaItem }) {
  return (
    <Link
      href="/"
      aria-label="MBN Ecuador"
      title="MBN Ecuador"
      className="group flex h-20 shrink items-center justify-center rounded-sm border border-transparent p-2 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-black/40 hover:shadow-[0_12px_24px_-10px_rgba(0,0,0,0.4)] md:h-32"
    >
      <Image
        src={logo.foto}
        alt="Logo de MBN Ecuador"
        width={256}
        height={128}
        className="h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
      />
    </Link>
  );
}

export function BrandLogosRow({ logos, patrocinadores }: BrandLogosRowProps) {
  return (
    <section className="torn-edge relative -mt-3 bg-obsidian py-16 md:py-20">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {logos.length > 0 ? (
          <div className="no-scrollbar flex w-full flex-nowrap items-center justify-center gap-4 overflow-x-auto md:gap-10">
            {logos.map((logo) => (
              <BrandLogoLink key={logo.id} logo={logo} />
            ))}
          </div>
        ) : null}

        {patrocinadores.length > 0 ? (
          <div className="mt-24">
            <h2 className="font-lato text-center text-xl font-black uppercase tracking-wider text-offwhite md:text-4xl">
              Partners
            </h2>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 md:gap-10">
              {patrocinadores.map((partner) => {
                const content = (
                  <Image
                    src={partner.foto}
                    alt={`Logo de ${partner.nombre}`}
                    width={260}
                    height={160}
                    className="max-h-full max-w-full object-contain transition-all duration-300 group-hover:scale-105"
                  />
                );

                const className =
                  "group flex h-20 w-40 items-center justify-center rounded-sm border border-transparent p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-black/40 hover:shadow-[0_12px_24px_-10px_rgba(0,0,0,0.4)] sm:h-40 sm:w-65";

                if (!partner.link) {
                  return (
                    <div
                      key={partner.id}
                      aria-label={partner.nombre}
                      title={partner.nombre}
                      className={className}
                    >
                      {content}
                    </div>
                  );
                }

                return (
                  <a
                    key={partner.id}
                    href={partner.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={partner.nombre}
                    title={partner.nombre}
                    className={className}
                  >
                    {content}
                  </a>
                );
              })}
            </div>
          </div>
        ) : null}

        <div className="mt-14 flex flex-col items-center justify-center gap-6">
          <h2 className="font-lato text-center text-xl font-black uppercase tracking-wider text-offwhite md:text-4xl">
            Redes MBN
          </h2>

          <div className="mt-6 flex items-center justify-center gap-8 md:gap-14">
            {SOCIAL_ICONS.map((social) => {
              const href =
                SOCIAL_LINKS.find((link) => link.label === social.label)?.href ?? "#";
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={href}
                  target={href === "#" ? undefined : "_blank"}
                  rel={href === "#" ? undefined : "noopener noreferrer"}
                  aria-label={social.label}
                  title={social.label}
                  className={`group flex items-center justify-center transition-all duration-300 ${social.color}`}
                >
                  <Icon
                    className="size-8 transition-transform group-hover:scale-110"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
