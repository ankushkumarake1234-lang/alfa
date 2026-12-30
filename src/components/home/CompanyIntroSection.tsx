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
      className="relative border-b border-border-neutral bg-off-white py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <ScrollReveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-carbon-black">
                <span
                  className="inline-block h-2 w-2 rounded-full bg-industrial-yellow"
                  aria-hidden="true"
                />
                <span>About {COMPANY.name}</span>
              </p>

              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-primary-text">
                Focused tooling craftsmanship in Bhosari, Pune
              </h2>

              <div className="mt-6 max-w-prose space-y-4 text-base leading-relaxed text-secondary-text sm:text-[1.0625rem]">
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

              <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-border-neutral pt-6">
                <div>
                  <p className="text-xs font-medium text-secondary-text">
                    Workshop base
                  </p>
                  <p className="mt-0.5 font-display text-lg font-semibold text-primary-text">
                    {COMPANY.locationShort}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-secondary-text">
                    Direct phone
                  </p>
                  <a
                    href={COMPANY.phones[0]?.href}
                    className="mt-0.5 block font-display text-lg font-semibold text-primary-text underline-offset-4 hover:underline"
                  >
                    {COMPANY.phones[0]?.display}
                  </a>
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 rounded-full bg-carbon-black px-5 py-2.5 text-sm font-semibold text-industrial-yellow transition-colors hover:bg-deep-charcoal lg:ml-auto"
                >
                  <span>Company profile</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <figure className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-border-neutral bg-steel-grey shadow-[0_16px_38px_rgba(21,23,25,0.08)]">
                <Image
                  src="/images/gallery/workshop-editorial.jpg"
                  alt="Modern industrial tool room interior with CNC machining centers and steel plates"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-secondary-text">
                <span>Tool room and precision machining environment</span>
                <span>Representative visual · actual photo pending</span>
              </figcaption>
            </figure>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
