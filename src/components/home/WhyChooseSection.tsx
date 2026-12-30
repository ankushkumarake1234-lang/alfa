import { COMPANY } from "@/config/company";
import { WHY_CHOOSE_PILLARS } from "@/config/homepage";
import { Container } from "@/components/ui/Container";

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="relative border-b border-metallic-silver/15 bg-midnight-navy py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="max-w-3xl">
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-metallic-silver">
            <span
              className="inline-block h-[2px] w-8 bg-industrial-red"
              aria-hidden="true"
            />
            <span>Why Choose {COMPANY.name}</span>
          </p>
          <h2 className="font-display text-4xl font-bold uppercase leading-[0.96] tracking-[0.02em] text-white sm:text-5xl">
            Built Around Practical Tooling Demands
          </h2>
        </div>

        {/* Clean 3-column typographic rule layout — no repetitive boxed cards */}
        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
          {WHY_CHOOSE_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="border-t-2 border-metallic-silver/25 pt-7 transition-colors duration-200 hover:border-industrial-red"
            >
              <span className="font-display text-4xl font-bold leading-none text-industrial-red sm:text-5xl">
                {pillar.number}
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-[0.03em] text-white sm:text-[1.75rem]">
                {pillar.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-metallic-silver sm:text-base">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
