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

/* End-of-page block (§11.0), merged with the next-page pager: two halves like the home file panels.
   Left (signal): label, headline, one sentence, one button. Right (white): the whole half links to the next page.
   With no next page (home), the left half spans the full width. The stand-alone NextPager hides itself. */
export function CtaBand({ label, title, text, primary, theme = "signal" }: CtaBandProps) {
  return (
    <section aria-labelledby="cta-band-title" className="grid lg:grid-cols-2 lg:[&:not(:has([data-cta-next]))]:grid-cols-1">
      <div data-theme={theme} className="flex flex-col overflow-hidden px-(--spacing-margin) py-(--spacing-section)">
        <SectionRule label={label} />
        <ParallaxText className="mt-(--space-header)">
          <h2 id="cta-band-title" className="max-w-[14ch] text-display font-semibold">{title}</h2>
        </ParallaxText>
        <Text as="p" className="mt-(--space-block) max-w-[44ch] text-lead">{text}</Text>
        <ActionGroup className="mt-(--space-header)">
          <VisitorCtaButton href={primary.href} label={primary.label} size="lg" />
        </ActionGroup>
      </div>
      <CtaNext />
    </section>
  );
}
