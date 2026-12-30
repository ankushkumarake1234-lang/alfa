import { EDITABLE_INDUSTRIES } from "@/config/homepage";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="relative border-b border-border-neutral bg-steel-grey py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-carbon-black">
                <span
                  className="inline-block h-2 w-2 rounded-full bg-industrial-yellow"
                  aria-hidden="true"
                />
                <span>Industries Served</span>
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-primary-text">
                Sectors we support
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-secondary-text">
                The industry list below is an editable draft prepared for
                confirmation by ALFA Engineering before final publication.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {EDITABLE_INDUSTRIES.map((industry) => (
                  <li
                    key={industry.code}
                    className="flex flex-col justify-between gap-3 rounded-[16px] border border-border-neutral bg-pure-white p-5 shadow-[0_4px_14px_rgba(21,23,25,0.03)]"
                  >
                    <span className="font-display text-lg font-semibold text-primary-text">
                      {industry.name}
                    </span>
                    <span className="w-fit rounded-full bg-steel-grey px-3 py-1 text-xs font-medium text-secondary-text">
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
