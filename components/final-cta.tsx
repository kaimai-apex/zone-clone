import { finalCta } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export function FinalCta() {
  return (
    <Section
      id="download"
      pad="cta"
      className="relative scroll-mt-28 overflow-hidden border-t border-[var(--border)]"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.18)_0%,transparent_65%)] blur-2xl" />

      <div className="relative mx-auto flex max-w-[640px] flex-col items-center text-center">
        <p className="text-display-md">{finalCta.eyebrow}</p>
        <p className="text-body-lg mt-4 max-w-[560px]">{finalCta.tagline}</p>
        <div className="mt-10">
          <ButtonLink href={finalCta.cta.href} size="lg">
            {finalCta.cta.label}
          </ButtonLink>
        </div>
        <p className="text-caption mt-4 text-[var(--text-dimmer)]">{finalCta.meta}</p>
      </div>
    </Section>
  );
}
