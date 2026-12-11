"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { LuChevronDown, LuMenu, LuSparkles, LuX } from "react-icons/lu";
import { BRAND_LOGO } from "@/mocks/brand/const-brand-logo";
import type { NavMenuSection } from "./nav-menu-config";
import type { NavLink } from "@/consts/layout/const-nav";

const DROPDOWN_CLASSES =
  "invisible absolute left-1/2 top-full z-30 -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100";

const DROPDOWN_PANEL_CLASSES =
  "min-w-48 rounded-sm border border-white/20 bg-[#d91236] p-2 shadow-2xl backdrop-blur-md";

function DropdownItem({ item }: { item: NavLink }) {
  return (
    <ItemLink
      item={item}
      className={`flex items-center justify-between gap-2 rounded-sm px-3.5 py-2 text-xs transition-colors hover:bg-white/20 ${item.isSpecial ? "font-bold text-white bg-black/20" : "font-semibold text-white"
        }`}
    />
  );
}

function MobileItem({ item, onClose }: { item: NavLink; onClose: () => void }) {
  return (
    <ItemLink
      item={item}
      onClose={onClose}
      className={`flex items-center gap-2 py-1.5 pl-4 text-xs transition-colors hover:text-white/80 ${item.isSpecial ? "text-white font-bold" : "text-white font-semibold"
        }`}
    />
  );
}

function ItemLink({
  item,
  className,
  onClose,
}: {
  item: NavLink;
  className: string;
  onClose?: () => void;
}) {
  const content = (
    <>
      <span>{item.label}</span>
      {item.isSpecial && <LuSparkles className="size-3.5 shrink-0" />}
    </>
  );

  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={item.href} onClick={onClose} className={className}>
      {content}
    </Link>
  );
}

function DesktopSection({ section }: { section: NavMenuSection }) {
  if (!section.items) {
    if (section.external) {
      return (
        <a
          href={section.href}
          className="px-2 py-1.5 transition-opacity hover:opacity-80"
        >
          {section.label}
        </a>
      );
    }
    return (
      <Link
        href={section.href ?? "/"}
        className="px-2 py-1.5 transition-opacity hover:opacity-80"
      >
        {section.label}
      </Link>
    );
  }

  return (
    <div className="group relative">
      {section.href ? (
        <Link
          href={section.href}
          className="flex items-center gap-1 px-2 py-1.5 transition-opacity hover:opacity-80 cursor-pointer"
        >
          {section.label}
          <LuChevronDown className="size-3.5 transition-transform duration-200 group-hover:rotate-180" />
        </Link>
      ) : (
        <button
          type="button"
          className="flex items-center gap-1 px-2 py-1.5 transition-opacity hover:opacity-80 cursor-pointer"
        >
          {section.label}
          <LuChevronDown className="size-3.5 transition-transform duration-200 group-hover:rotate-180" />
        </button>
      )}
      <div className={DROPDOWN_CLASSES}>
        <div className={DROPDOWN_PANEL_CLASSES}>
          {section.items.map((item) => (
            <DropdownItem key={item.label} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileLabel({ label }: { label: string }) {
  return (
    <p className="pt-3 pb-1 text-xs font-semibold uppercase tracking-widest text-white/60">
      {label}
    </p>
  );
}

function NavLogo({ className, imgClassName }: { className: string; imgClassName: string }) {
  return (
    <Link href="/" className="group flex items-center justify-center">
      <div
        className={`relative overflow-hidden rounded-md border border-white/20 bg-black/90 p-1 shadow-lg transition-transform duration-300 group-hover:scale-105 ${className}`}
      >
        <Image
          src={BRAND_LOGO.src}
          alt={BRAND_LOGO.alt}
          width={BRAND_LOGO.width}
          height={BRAND_LOGO.height}
          priority
          sizes="(min-width: 1024px) 80px, 48px"
          className={`w-auto object-contain ${imgClassName}`}
        />
      </div>
    </Link>
  );
}

interface SiteNavClientProps {
  menu: NavMenuSection[];
  alwaysSolid?: boolean;
}

export function SiteNavClient({ menu, alwaysSolid = false }: SiteNavClientProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isSolid = alwaysSolid || scrolled || open;
  const close = () => setOpen(false);
  const middle = Math.ceil(menu.length / 2);
  const leftSections = menu.slice(0, middle);
  const rightSections = menu.slice(middle);

  return (
    <header className="relative z-50 w-full font-lato">
      <div className="relative">
        <div className={`bg-[#f51e45] text-white ${isSolid ? "shadow-md" : "shadow-xs"}`}>
          <div className="mx-auto flex h-28 max-w-[1400px] items-center justify-between px-5 md:px-10 lg:justify-center">
            {/* Escritorio */}
            <nav className="hidden w-full items-center justify-center gap-10 whitespace-nowrap text-[14px] font-black tracking-wide lg:flex">
              <div className="flex w-[45%] items-center justify-end gap-5">
                {leftSections.map((section) => (
                  <DesktopSection key={section.label} section={section} />
                ))}
              </div>

              <div className="flex w-[10%] shrink-0 justify-center">
                <NavLogo className="" imgClassName="h-20" />
              </div>

              <div className="flex w-[45%] items-center justify-start gap-5">
                {rightSections.map((section) => (
                  <DesktopSection key={section.label} section={section} />
                ))}
              </div>
            </nav>
          </div>
        </div>

        {/* Móvil */}
        <div className="absolute inset-x-0 top-0 flex h-28 items-center justify-between px-5 md:px-10 lg:hidden">
          <NavLogo className="shadow-md" imgClassName="h-12" />
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-md border border-white/30 text-white transition-colors hover:bg-white/10 cursor-pointer"
          >
            {open ? <LuX className="size-6" /> : <LuMenu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="absolute z-10 w-full max-h-[80vh] overflow-y-auto border-b border-white/15 bg-[#e0143a] px-6 py-6 shadow-2xl backdrop-blur-md lg:hidden font-lato">
          {menu.map((section) => (
            <div key={section.label}>
              {section.href && section.items ? (
                <>
                  <Link
                    href={section.href}
                    onClick={close}
                    className="block border-b border-white/10 pb-2 py-2 text-sm font-semibold uppercase tracking-wider text-white"
                  >
                    {section.label}
                  </Link>
                  <div className="space-y-1.5 py-2">
                    {section.items.map((item) => (
                      <MobileItem key={item.label} item={item} onClose={close} />
                    ))}
                  </div>
                </>
              ) : section.items ? (
                <>
                  <MobileLabel label={section.label} />
                  {section.items.map((item) => (
                    <MobileItem key={item.label} item={item} onClose={close} />
                  ))}
                </>
              ) : section.external ? (
                <a
                  href={section.href}
                  onClick={close}
                  className="block py-2 text-sm font-semibold uppercase tracking-wider text-white"
                >
                  {section.label}
                </a>
              ) : (
                <Link
                  href={section.href ?? "/"}
                  onClick={close}
                  className="block pt-3 py-2 text-sm font-semibold uppercase tracking-wider text-white"
                >
                  {section.label}
                </Link>
              )}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}