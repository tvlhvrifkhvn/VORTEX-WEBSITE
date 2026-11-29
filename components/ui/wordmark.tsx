import { cn } from "@/lib/utils";
import { site } from "@/content/site";

/** Typographic wordmark VORTEXONE (Inter Tight 700, −0.04em) — used until a logo is supplied (§7.4).
    "One" (and the "1" of the V1 monogram) in signal so the name reads as two words (logotype; user request). */
/** `split`: "VORTEX ONE" with a word space (footer giant wordmark). */
export function Wordmark({ className, monogram, split }: { className?: string; monogram?: boolean; split?: boolean }) {
  return (
    <span className={cn("font-sans font-bold uppercase leading-none tracking-[-0.04em]", className)}>
      {monogram ? (
        <>
          <span aria-hidden="true">V<span className="text-signal">1</span></span>
          <span className="sr-only">{site.name}</span>
        </>
      ) : split ? (
        <>
          {site.name.replace(/One$/, "")}
          <span className="ml-[0.22em]">One</span>
        </>
      ) : (
        <>
          {site.name.replace(/One$/, "")}
          <span className="text-signal">One</span>
        </>
      )}
    </span>
  );
}
