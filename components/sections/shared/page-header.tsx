import type { ImageId } from "@/content/images";
import { Section } from "@/components/ui/section";
import { ImageFrame } from "@/components/ui/image-frame";
import { Text } from "@/components/ui/text";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { KineticHeadline } from "@/components/motion/kinetic-headline";

interface PageHeaderProps {
  label: string;
  lines: string[];
  lead?: string;
  image?: ImageId;
  /** Breadcrumb label for this page (VORTEXONE / <crumb>). */
  crumb: string;
  children?: React.ReactNode;
  /** Centred one-line H1 sized to span the content width: `fit` = the line's width in em (measured). */
  fit?: number;
}

/* Hero for single pages (pricing, calculator, work, about…): breadcrumb, label, kinetic H1, lead, optional object. */
export function PageHeader({ label, lines, lead, image, crumb, children, fit }: PageHeaderProps) {
  if (fit) {
    return (
      <Section aria-labelledby="page-title" className="pt-6 pb-(--space-header) lg:pt-8">
        <Breadcrumb items={[{ label: crumb }]} />
        {/* Fit mode: no label row (the breadcrumb already names the page). */}
        <div className="mt-(--space-block) flex flex-col items-center gap-(--space-block) text-center">
          <div id="page-title" style={{ "--fit": fit } as React.CSSProperties} className="w-full">
            <KineticHeadline lines={lines} className="text-[length:calc(min(100vw-2*var(--spacing-margin),82rem)/var(--fit))] leading-[0.9] font-semibold tracking-[-0.045em] whitespace-nowrap" />
          </div>
          {lead && <Text as="p" className="text-lead text-muted-foreground lg:whitespace-nowrap">{lead}</Text>}
          {children}
        </div>
      </Section>
    );
  }
  return (
    <Section aria-labelledby="page-title" className="pt-6 lg:pt-8">
      <Breadcrumb items={[{ label: crumb }]} />
      <div className="grid-vx mt-(--space-header) items-end gap-y-(--space-header)">
        <div className="col-span-4 flex flex-col gap-(--space-block) md:col-span-8 lg:col-span-8">
          <p className="label-mono">{label}</p>
          <div id="page-title" className="mt-[calc(var(--space-header)-var(--space-block))]">
            <KineticHeadline lines={lines} className="text-h2 font-semibold md:text-display" />
          </div>
          {lead && <Text as="p" className="max-w-[56ch] text-lead text-muted-foreground">{lead}</Text>}
          {children}
        </div>
        {image && (
          <ImageFrame slot={image} block="left" priority sizes="(min-width: 1024px) 25vw, 60vw" className="col-span-3 md:col-span-3 lg:col-span-3 lg:col-start-10" />
        )}
      </div>
    </Section>
  );
}
