import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/config/company";
import { Container } from "@/components/ui/Container";

export function CompanyIntroSection() {
  return (
    <section
      id="about-intro"
      className="relative border-b border-metallic-silver/15 bg-midnight-navy py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Heading & Copy */}
          <div className="lg:col-span-6">
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-metallic-silver">
              <span
                className="inline-block h-[2px] w-8 bg-industrial-red"
                aria-hidden="true"
              />
              <span>About {COMPANY.name}</span>
            </p>

            <h2 className="font-display text-4xl font-bold uppercase leading-[0.98] tracking-[0.015em] text-white sm:text-5xl lg:text-[3.5rem]">
              Focused Tooling Craftsmanship in Bhosari, Pune
            </h2>

            <div className="mt-8 space-y-5 border-l border-metallic-silver/25 pl-6 text-base leading-relaxed text-metallic-silver sm:text-lg">
              <p>
                {COMPANY.name} operates from Anand Nagar, Shantinagar in the
                Bhosari industrial belt of Pune, serving manufacturing needs
                across press tools, plastic moulds, jigs and fixtures, standard
                die sets, and mould bases.
              </p>
              <p>
                Alongside tooling fabrication, our focus covers precision tool
                room work, jig boring, and CNC wire cut jobs — executed with
                disciplined attention to fitment, geometry, and customer
                drawings.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-metallic-silver/15 pt-7">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-metallic-silver">
                  Base of Operations
                </p>
                <p className="mt-1 font-display text-xl font-semibold uppercase tracking-[0.04em] text-white">
                  {COMPANY.locationShort}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-metallic-silver">
                  Direct Enquiries
                </p>
                <a
                  href={COMPANY.phones[0]?.href}
                  className="mt-1 block font-display text-xl font-semibold tracking-[0.04em] text-white hover:underline"
                >
                  {COMPANY.phones[0]?.display}
                </a>
              </div>
              <Link
                href="/about"
                className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-metallic-silver"
              >
                <span>Company Profile</span>
                <ArrowUpRight className="h-4 w-4 text-industrial-red" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Editorial Workshop Visual */}
          <figure className="lg:col-span-6 lg:pt-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-metallic-silver/20 bg-navy-elevated">
              <Image
                src="/images/gallery/workshop-editorial.jpg"
                alt="Modern industrial tool room interior with CNC machining centers and steel plates"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-industrial-red"
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-metallic-silver">
              <span>Tool room &amp; precision machining environment</span>
              <span className="font-mono text-[11px] text-metallic-silver/80">
                Representative visual — actual facility photo pending
              </span>
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
