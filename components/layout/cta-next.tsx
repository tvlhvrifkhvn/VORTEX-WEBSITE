"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { pager } from "@/content/nav";
import { site } from "@/content/site";
import { SectionRule } from "@/components/ui/section-header";

/* Right half of the closing block: the next page in the reading order (content/nav.ts → pager).
   Whole half is one link; arrow slides on hover. Renders nothing when there is no next page. */
export function CtaNext() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const next = pager[path];
  if (!site.features.nextPager || !next) return null;
  return (
    <Link
      href={next.href}
      data-cta-next=""
      data-theme="white"
      className="group flex flex-col px-(--spacing-margin) py-(--spacing-section) transition-colors duration-300 hover:bg-card focus-visible:bg-card"
    >
      <SectionRule label={next.label} />
      <span className="mt-auto flex items-end justify-between gap-6 pt-(--space-header) text-h2 font-semibold">
        <span className="min-w-0 max-w-[14ch]">{next.title}</span>
        <span aria-hidden="true" className="font-sans transition-transform duration-300 ease-out-expo group-hover:translate-x-3">→</span>
      </span>
    </Link>
  );
}
