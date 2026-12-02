"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { LuChevronDown, LuMenu, LuSparkles, LuX } from "react-icons/lu";
import { BRAND_LOGO } from "@/mocks/brand/const-brand-logo";
import type { NavMenuSection } from "./nav-menu-config";
import type { NavLink } from "@/consts/layout/const-nav";

const DROPDOWN_CLASSES =
  "invisible absolute left-1/2 top-full -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100";

const DROPDOWN_PANEL_CLASSES =
  "min-w-48 rounded-sm border border-white/20 bg-[#d91236] p-2 shadow-2xl backdrop-blur-md";

function DropdownItem({ item }: { item: NavLink }) {
  return (
    <ItemLink
      item={item}
      className={`flex items-center justify-between gap-2 rounded-sm px-3.5 py-2 text-xs transition-colors hover:bg-white/20 ${
        item.isSpecial ? "font-bold text-white bg-black/20" : "font-semibold text-white"
      }`}
    />
  );
}

function MobileItem({ item, onClose }: { item: NavLink; onClose: () => void }) {
  return (
    <ItemLink
      item={item}
      onClose={onClose}
      className={`flex items-center gap-2 py-1.5 pl-4 text-xs transition-colors hover:text-white/80 ${
        item.isSpecial ? "text-white font-bold" : "text-white font-semibold"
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

  return (
    <header className="relative z-50 w-full">
      <div className="h-7 w-full bg-[#f51e45]" />

      <div
        className={`relative bg-white py-2 ${isSolid ? "shadow-md" : "shadow-xs"}`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 md:px-15">
          <div className="hidden lg:block lg:w-32" />

          <Link href="/" className="mx-auto group flex items-center justify-center">
            <Image
              src={BRAND_LOGO.src}
              alt={BRAND_LOGO.alt}
              width={BRAND_LOGO.width}
              height={BRAND_LOGO.height}
              priority
              sizes="(max-width: 768px) 48px, 100px"
              className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105 md:h-[120px]"
            />
          </Link>

          <div className="flex items-center lg:hidden">
            <button
              type="button"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex size-10 items-center justify-center rounded-md border border-slate-ink/20 text-slate-ink transition-colors hover:bg-slate-ink/5 cursor-pointer"
            >
              {open ? <LuX className="size-6" /> : <LuMenu className="size-6" />}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#f51e45] text-white">
        <div className="mx-auto flex h-12 max-w-[1400px] items-center justify-center px-5 md:px-10">
          <nav className="hidden items-center gap-6 text-[15px] font-black tracking-wide font-lato lg:flex">
            {menu.map((section) => (
              <DesktopSection key={section.label} section={section} />
            ))}
          </nav>
        </div>
      </div>

      {open && (
        <nav className="border-b border-white/15 bg-[#e0143a] px-6 py-6 shadow-2xl backdrop-blur-md lg:hidden max-h-[80vh] overflow-y-auto absolute w-full font-lato">
          {menu.map((section) => (
            <div key={section.label}>
              {section.href && section.items ? (
                <>
                  <Link
                    href={section.href}
                    onClick={close}
                    className="block py-2 text-sm font-semibold uppercase tracking-wider text-white border-b border-white/10 pb-2"
                  >
                    {section.label}
                  </Link>
                  <div className="py-2 space-y-1.5">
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
                  className="block py-2 text-sm font-semibold uppercase tracking-wider text-white pt-3"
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
