import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICE_DETAILS } from "@/config/services";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ServicesShowcaseSection() {
  return (
    <section
      id="services"
      className="relative scroll-mt-24 border-b border-border-neutral bg-steel-grey py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Products & Services"
          title="Core tooling and machining capabilities"
          description="Explore our seven core service categories. Select any card to view process details, applications, and request a tailored quote."
          tone="light"
          action={
            <Button href="/services" variant="secondary" size="md">
              <span>All services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          }
        />

        {/* Responsive 3-col / 2-col / 1-col grid of crisp 20px-rounded white cards */}
        <ScrollReveal>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_DETAILS.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-border-neutral bg-pure-white shadow-[0_6px_22px_rgba(21,23,25,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-carbon-black/25 hover:shadow-[0_14px_30px_rgba(21,23,25,0.1)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-deep-charcoal">
                  {service.image ? (
                    <Image
                      src={service.image}
                      alt={`Representative ${service.title} visual`}
                      fill
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-[1.35rem] font-semibold leading-snug tracking-[-0.015em] text-primary-text">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-secondary-text">
                    {service.tagline}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-border-neutral pt-4 text-sm font-semibold text-primary-text">
                    <span>View Details</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-steel-grey text-carbon-black transition-colors group-hover:bg-industrial-yellow">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}

            {/* Balanced Enquiry Card completing the grid */}
            <Link
              href="/contact"
              className="group flex h-full flex-col justify-between rounded-[20px] bg-carbon-black p-7 text-pure-white shadow-[0_8px_24px_rgba(21,23,25,0.12)] transition-all duration-200 hover:-translate-y-1 hover:bg-deep-charcoal sm:col-span-2 lg:col-span-2"
            >
              <div>
                <span className="inline-block rounded-full bg-industrial-yellow px-3 py-1 text-xs font-semibold text-carbon-black">
                  Custom requirements
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-pure-white sm:text-3xl">
                  Need a custom tooling or machining quotation?
                </h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-light-text">
                  Share your drawing reference, material requirement, or
                  component scope directly with ALFA Engineering in Bhosari,
                  Pune.
                </p>
              </div>
              <div className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-industrial-yellow px-6 py-3 text-sm font-semibold text-carbon-black transition-colors group-hover:bg-industrial-yellow-hover">
                <span>Start an enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </Link>
          </div>
        </ScrollReveal>

        <p className="mt-8 text-xs text-secondary-text">
          Imagery shown is representative visual material illustrating each
          service category until verified ALFA Engineering photographs are
          supplied.
        </p>
      </Container>
    </section>
  );
}
