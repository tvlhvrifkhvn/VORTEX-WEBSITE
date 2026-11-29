import { ActionGroup } from "@/components/ui/action-group";
import { SectionRule } from "@/components/ui/section-header";
import { Text } from "@/components/ui/text";
import { VisitorCtaButton } from "./visitor-mode";
import { CtaNext } from "./cta-next";
import { ParallaxText } from "@/components/motion/parallax-text";

interface CtaBandProps {
  label: string;
  title: string;
  text: string;
  primary: { label: string; href: string };
  /** Kept for content compatibility; not rendered (one action only, user request 2026-11-29). */
  secondary?: { label: string; href: string };
  theme?: "signal" | "ink";
}

/* End-of-page block (§11.0), merged with the next-page link as two horizontal bands in one block:
   signal band (label → headline left | sentence + one button right) with a slim white "Next →" strip attached below.
   The stand-alone NextPager hides itself under it. */
export function CtaBand({ label, title, text, primary, theme = "signal" }: CtaBandProps) {
  return (
    <section aria-labelledby="cta-band-title">
      <div data-theme={theme} className="overflow-hidden py-(--spacing-section)">
        <div className="container-vx">
          <SectionRule label={label} />
          <div className="grid-vx mt-(--space-header) items-end gap-y-(--space-block)">
            <ParallaxText className="col-span-4 md:col-span-8 lg:col-span-7">
              <h2 id="cta-band-title" className="max-w-[14ch] text-display font-semibold">{title}</h2>
            </ParallaxText>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <Text as="p" className="max-w-[44ch] text-lead">{text}</Text>
              <ActionGroup className="mt-(--space-block)">
                <VisitorCtaButton href={primary.href} label={primary.label} size="lg" />
              </ActionGroup>
            </div>
          </div>
        </div>
      </div>
      <CtaNext />
    </section>
  );
}
