"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { pager } from "@/content/nav";
import { site } from "@/content/site";

/* Strip under the closing block: the next page in the reading order (content/nav.ts → pager).
   The whole strip is one link; arrow slides on hover. Renders nothing when there is no next page. */
export function CtaNext() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const next = pager[path];
  if (!site.features.nextPager || !next) return null;
  return (
    <Link href={next.href} data-cta-next="" data-theme="white" className="group block transition-colors duration-300 hover:bg-card focus-visible:bg-card">
      {/* Slim strip under the signal band: label · next page · arrow on one line. */}
      <span className="container-vx flex items-center justify-between gap-(--space-inline) py-(--space-block)">
        <span className="flex min-w-0 items-baseline gap-(--space-inline)">
          <span className="label-mono shrink-0 text-muted-foreground">{next.label}</span>
          <span className="truncate text-h3 font-semibold">{next.title}</span>
        </span>
        <span aria-hidden="true" className="text-h3 font-sans transition-transform duration-300 ease-out-expo group-hover:translate-x-3">→</span>
      </span>
    </Link>
  );
}
