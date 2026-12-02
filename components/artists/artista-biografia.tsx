"use client";

import { useEffect, useRef, useState } from "react";
import { LuChevronDown } from "react-icons/lu";

const COVER_SELECTOR = "[data-artist-cover]";
const BUTTON_SPACE = 26;
const DESKTOP_QUERY = "(min-width: 1024px)";

interface ArtistaBiografiaProps {
  html: string;
}

export function ArtistaBiografia({ html }: ArtistaBiografiaProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);
  const [maxHeight, setMaxHeight] = useState<number | null>(null);
  const [measured, setMeasured] = useState(false);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    if (expanded) return;

    const cover = document.querySelector<HTMLElement>(COVER_SELECTOR);

    let cancelled = false;

    const applyMeasure = (height: number | null, truncated: boolean) => {
      setMaxHeight(height);
      setIsTruncated(truncated);
      setMeasured(true);
    };

    const measure = () => {
      if (cancelled) return;

      if (!cover || !window.matchMedia(DESKTOP_QUERY).matches) {
        applyMeasure(null, false);
        return;
      }

      const available = Math.floor(
        cover.getBoundingClientRect().bottom - content.getBoundingClientRect().top,
      );

      if (available <= 0 || content.scrollHeight <= available + 1) {
        applyMeasure(null, false);
        return;
      }

      const lineHeight = parseFloat(window.getComputedStyle(content).lineHeight) || 24;
      const lines = Math.max(1, Math.floor((available - BUTTON_SPACE) / lineHeight));

      applyMeasure(lines * lineHeight, true);
    };

    const frame = window.requestAnimationFrame(measure);

    window.addEventListener("resize", measure);
    document.fonts?.ready.then(() => {
      if (!cancelled) window.requestAnimationFrame(measure);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
    };
  }, [expanded, html]);

  const handleToggle = () => {
    const nextExpanded = !expanded;
    setExpanded(nextExpanded);

    if (nextExpanded) {
      setMaxHeight(null);
    } else {
      setMeasured(false);
    }
  };

  return (
    <div className="mt-6">
      <span className="eyebrow text-base font-bold uppercase tracking-wider text-gold font-lato">
        Biografía
      </span>
      <div
        ref={contentRef}
        style={!expanded && maxHeight !== null ? { maxHeight, overflow: "hidden" } : undefined}
        className={`mt-3 text-sm leading-relaxed text-offwhite/85 md:text-base [&>strong]:text-white [&>strong]:font-extrabold ${
          !expanded && !measured ? "lg:max-h-[6.5rem] lg:overflow-hidden" : ""
        }`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {isTruncated && (
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={expanded}
          className="mt-2 inline-flex cursor-pointer items-center gap-1 text-xs font-bold uppercase tracking-wider text-gold transition-colors hover:text-[#f51e45]"
        >
          {expanded ? "Ver menos" : "Ver más"}
          <LuChevronDown
            className={`size-3.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      )}
    </div>
  );
}
