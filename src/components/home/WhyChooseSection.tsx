import { COMPANY } from "@/config/company";
import { WHY_CHOOSE_PILLARS } from "@/config/homepage";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="relative border-b border-border-light bg-metallic-grey py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow={`Why Choose ${COMPANY.name}`}
          title="Built Around Practical Tooling Demands"
          tone="light"
        />

        <ScrollReveal>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-[4px] border-t-2 border-t-engineering-red border-x border-b border-x-border-light border-b-border-light bg-pure-white p-7 shadow-[0_6px_20px_rgba(16,38,61,0.05)]"
              >
                <span className="font-display text-4xl font-bold leading-none text-engineering-red sm:text-5xl">
                  {pillar.number}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-[0.02em] text-dark-heading">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dark-body sm:text-base">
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
