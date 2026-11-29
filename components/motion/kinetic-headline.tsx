interface KineticHeadlineProps {
  /** Manual line breaks from content (§4.4). */
  lines: string[];
  as?: "h1" | "h2" | "p";
  className?: string;
  /** Optional class per line (e.g. a bigger first line). */
  lineClasses?: string[];
}

/* §6.2.2 — CSS-only so it starts on first paint with no hydration flash.
   Runs only when <html data-motion="on">; otherwise the text is static. Real text stays in the DOM. */
export function KineticHeadline({ lines, as: Tag = "h1", className, lineClasses }: KineticHeadlineProps) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className={`kinetic-line -mb-[0.16em] block overflow-hidden pb-[0.22em] ${lineClasses?.[i] ?? ""}`}>
          <span className="block animate-kinetic-in" style={{ animationDelay: `${120 + i * 80}ms` }}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

