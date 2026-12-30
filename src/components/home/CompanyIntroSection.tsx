import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/config/company";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function CompanyIntroSection() {
  return (
    <section
      id="about-intro"
      className="relative border-b border-border-light bg-pure-white py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <ScrollReveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Copy */}
            <div className="lg:col-span-6">
              <p className="mb-3.5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-dark-body">
                <span
                  className="inline-block h-[2px] w-8 bg-engineering-red"
                  aria-hidden="true"
                />
                <span>About {COMPANY.name}</span>
              </p>

              <h2 className="font-display text-3xl font-bold uppercase leading-[1.0] tracking-[0.015em] text-dark-heading sm:text-4xl lg:text-[2.85rem]">
                Focused Tooling Craftsmanship in Bhosari, Pune
              </h2>

              <div className="mt-6 space-y-4 border-l-2 border-engineering-red/80 pl-5 text-base leading-relaxed text-dark-body">
                <p>
                  {COMPANY.name} operates from Anand Nagar, Shantinagar in the
                  Bhosari industrial belt of Pune, supporting manufacturing needs
                  across press tools, plastic moulds, jigs and fixtures,
                  standard die sets, and mould bases.
                </p>
                <p>
                  Alongside tooling fabrication, our focus covers precision tool
                  room work, jig boring, and CNC wire cut jobs — executed with
                  disciplined attention to fitment, geometry, and customer
                  drawings.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-border-light pt-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-dark-body">
                    Location
                  </p>
                  <p className="mt-0.5 font-display text-xl font-bold uppercase tracking-[0.03em] text-dark-heading">
                    {COMPANY.locationShort}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-dark-body">
                    Direct Phone
                  </p>
                  <a
                    href={COMPANY.phones[0]?.href}
                    className="mt-0.5 block font-display text-xl font-bold tracking-[0.03em] text-dark-heading hover:text-engineering-red hover:underline"
                  >
                    {COMPANY.phones[0]?.display}
                  </a>
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-dark-heading transition-colors hover:text-engineering-red lg:ml-auto"
                >
                  <span>Company Profile</span>
                  <ArrowUpRight className="h-4 w-4 text-engineering-red" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Workshop Visual */}
            <figure className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-border-light bg-metallic-grey shadow-[0_14px_34px_rgba(16,38,61,0.1)]">
                <Image
                  src="/images/gallery/workshop-editorial.jpg"
                  alt="Modern industrial tool room interior with CNC machining centers and steel plates"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-dark-body">
                <span>Tool room &amp; precision machining environment</span>
                <span className="font-mono text-[11px]">
                  Representative visual · actual photo pending
                </span>
              </figcaption>
            </figure>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
