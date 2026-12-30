import { COMPANY } from "@/config/company";
import { WHY_CHOOSE_PILLARS } from "@/config/homepage";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="relative border-b border-border-neutral bg-off-white py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow={`Why Choose ${COMPANY.name}`}
          title="Built around practical tooling demands"
          tone="light"
        />

        <ScrollReveal>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-[16px] border border-border-neutral bg-pure-white p-7 shadow-[0_6px_20px_rgba(21,23,25,0.04)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-industrial-yellow font-display text-sm font-bold text-carbon-black">
                  {pillar.number}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.015em] text-primary-text sm:text-[1.35rem]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-secondary-text">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
