import { EDITABLE_INDUSTRIES } from "@/config/homepage";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="relative border-b border-border-light bg-pure-white py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="mb-3.5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-dark-body">
                <span
                  className="inline-block h-[2px] w-8 bg-engineering-red"
                  aria-hidden="true"
                />
                <span>Industries Served</span>
              </p>
              <h2 className="font-display text-3xl font-bold uppercase leading-[1.0] tracking-[0.015em] text-dark-heading sm:text-4xl lg:text-[2.75rem]">
                Sectors We Support
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-dark-body">
                The industry list below is intentionally structured as an
                editable draft for confirmation by ALFA Engineering before final
                publication.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-border-light border-y border-border-light">
                {EDITABLE_INDUSTRIES.map((industry) => (
                  <li
                    key={industry.code}
                    className="flex flex-wrap items-center justify-between gap-4 py-5"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-xs font-semibold tracking-[0.16em] text-engineering-red">
                        {industry.code}
                      </span>
                      <span className="font-display text-xl font-bold uppercase tracking-[0.03em] text-dark-heading sm:text-2xl">
                        {industry.name}
                      </span>
                    </div>
                    <span className="rounded-[2px] bg-metallic-grey px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-dark-body">
                      {industry.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
