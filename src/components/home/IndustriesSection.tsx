import { EDITABLE_INDUSTRIES } from "@/config/homepage";
import { Container } from "@/components/ui/Container";

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="relative border-b border-metallic-silver/15 bg-deep-blue/25 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-metallic-silver">
              <span
                className="inline-block h-[2px] w-8 bg-industrial-red"
                aria-hidden="true"
              />
              <span>Industries Served</span>
            </p>
            <h2 className="font-display text-4xl font-bold uppercase leading-[0.96] tracking-[0.02em] text-white sm:text-5xl">
              Sectors We Support
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-metallic-silver sm:text-base">
              The industry list below is intentionally structured as an editable
              draft for confirmation by ALFA Engineering before final
              publication.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-metallic-silver/18 border-y border-metallic-silver/18">
              {EDITABLE_INDUSTRIES.map((industry) => (
                <li
                  key={industry.code}
                  className="flex flex-wrap items-center justify-between gap-4 py-5"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-xs tracking-[0.18em] text-metallic-silver">
                      {industry.code}
                    </span>
                    <span className="font-display text-xl font-semibold uppercase tracking-[0.04em] text-white sm:text-2xl">
                      {industry.name}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-metallic-silver/80">
                    {industry.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
