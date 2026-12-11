import Link from "next/link";
import {
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import { LuArrowRight } from "react-icons/lu";
import { FOOTER_COLUMNS } from "./nav-menu-config";
import { SOCIAL_LINKS } from "@/consts/layout/const-socials";
import {
  CONTACT_EMAILS,
  CONTACT_LOCATION,
  CONTACT_PHONE,
} from "@/consts/layout/const-contact";
import type { NavLink } from "@/consts/layout/const-nav";

const SOCIAL_ICONS: Record<string, IconType> = {
  YouTube: FaYoutube,
  Instagram: FaInstagram,
  TikTok: FaTiktok,
  WhatsApp: FaWhatsapp,
};

function FooterLink({ link }: { link: NavLink }) {
  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-offwhite transition-colors hover:text-white"
      >
        {link.label}
      </a>
    );
  }

  return (
    <Link
      href={link.href}
      className="text-sm text-offwhite transition-colors hover:text-white"
    >
      {link.label}
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer id="contacto" className="bg-obsidian scroll-mt-20">
      <div className="flex flex-col md:flex-row border-b border-offwhite/10 bg-surface-dark/60">

        <div className="mx-auto flex w-full md:w-1/2 flex-col md:flex-row">
          <div className="flex justify-between h-px w-full bg-offwhite/10 md:h-auto md:w-px" />
          <div className="flex flex-1 flex-col items-center justify-between gap-4 p-8 md:flex-row md:px-10">
            <div>
              <p className="text-lg font-bold text-offwhite md:text-xl uppercase tracking-wide font-lato">
                Registro de Artistas
              </p>
              <p className="mt-1 text-sm text-offwhite/80">
                Únete a nuestro catálogo oficial.
              </p>
            </div>
            <Link
              href="/artistas/registro"
              className="eyebrow flex w-full md:w-auto items-center justify-center gap-2 rounded-sm bg-[#f51e45] px-6 py-3 text-white transition-colors hover:bg-crimson cursor-pointer"
            >
              Aplicar Ahora
              <LuArrowRight className="size-4" />
            </Link>
          </div>
        </div>
        <div className="mx-auto flex w-full md:w-1/2 flex-col md:flex-row">
          <div className="flex justify-between h-px w-full max-w-350 bg-offwhite/10 md:h-auto md:w-px" />
          <div className="flex flex-1 flex-col items-center justify-between gap-4 p-8 md:flex-row md:px-10">
            <div>
              <p className="text-lg font-bold text-offwhite md:text-xl uppercase tracking-wide font-lato">
                Registro de Medios
              </p>
              <p className="mt-1 text-sm text-offwhite/80">
                Regístrate para formar parte del equipo de difusión y cobertura de MBN.
              </p>
            </div>
            <Link
              href="/medios/registro"
              className="eyebrow flex w-full md:w-auto items-center justify-center gap-2 rounded-sm bg-[#f51e45] px-6 py-3 text-white transition-colors hover:bg-crimson cursor-pointer"
            >
              Únete ahora
              <LuArrowRight className="size-4" />
            </Link>
          </div>
        </div>

      </div>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 md:grid-cols-4 md:px-10">
        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-black text-gold uppercase tracking-widest font-lato">
              {column.title}
            </h3>
            <ul className="mt-6 space-y-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  <FooterLink link={link} />
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="text-sm font-black text-gold uppercase tracking-widest font-lato">
            Contacto &amp; Redes
          </h3>
          <div className="mt-6 flex flex-wrap gap-3">
            {SOCIAL_LINKS.map((social) => {
              const Icon = SOCIAL_ICONS[social.label];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-12 items-center justify-center rounded-sm bg-white/5 border border-transparent text-offwhite transition-all hover:-translate-y-1 hover:border-gold hover:text-gold hover:bg-black/40 hover:shadow-lg"
                >
                  <Icon className="size-[18px]" aria-hidden="true" />
                </a>
              );
            })}
          </div>
          <div className="mt-6 space-y-1.5 text-sm text-offwhite">
            {CONTACT_EMAILS.map((email) => (
              <p key={email} className="hover:text-gold transition-colors cursor-pointer">
                {email}
              </p>
            ))}
            <p className="pt-2 text-xs text-offwhite">
              {CONTACT_PHONE} · {CONTACT_LOCATION}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-offwhite/10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-6 text-xs text-offwhite md:flex-row md:items-center md:justify-between md:px-10">
          <p>MBN Ecuador ® - Mis Bandas Nacionales. Todos los derechos reservados.</p>
          <p>Radio · Booking · Servicios · Medios</p>
        </div>
      </div>
    </footer>
  );
}
