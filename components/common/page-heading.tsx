"use client";

import { useLayoutEffect, useState, type ComponentPropsWithoutRef } from "react";

type PageHeadingProps = ComponentPropsWithoutRef<"h1">;

/**
 * Renders the page's single `<h1>` while visible.
 *
 * With `cacheComponents`, Next.js keeps recently visited routes mounted in
 * hidden React `<Activity>` boundaries. The preserved DOM would otherwise
 * leave stale `<h1>` elements in the document after client-side navigation.
 * When Activity hides this route, the heading is demoted to a `<div>` and
 * restored to `<h1>` when the route becomes visible again.
 */
export function PageHeading({ children, ...props }: PageHeadingProps) {
  const [isHidden, setIsHidden] = useState(false);

  useLayoutEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (active) {
        setIsHidden(false);
      }
    });

    return () => {
      active = false;
      setIsHidden(true);
    };
  }, []);

  if (isHidden) {
    return <div {...props}>{children}</div>;
  }

  return <h1 {...props}>{children}</h1>;
}
