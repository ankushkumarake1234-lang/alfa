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
      className="relative scroll-mt-20 border-b border-border-light bg-metallic-grey py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Products & Services"
          title="Core Tooling & Machining Capabilities"
          description="Explore our seven core service categories. Each card links directly to process details, applications, and quotation pre-fill."
          tone="light"
          action={
            <Button href="/services" variant="secondary" size="md">
              <span>All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          }
        />

        {/* Crisp white cards on Metallic Grey (#F0F3F6) with equal heights & hover zoom */}
        <ScrollReveal>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_DETAILS.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-border-light bg-pure-white shadow-[0_6px_20px_rgba(16,38,61,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-industrial-navy/35 hover:shadow-[0_14px_30px_rgba(16,38,61,0.12)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-industrial-navy">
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
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-engineering-red">
                    Service {service.code}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-[0.02em] text-dark-heading">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-dark-body">
                    {service.tagline}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-border-light pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-dark-heading transition-colors group-hover:text-engineering-red">
                    <span>View Details</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-engineering-red transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}

            {/* Balanced Enquiry Card completing the 8th slot in the 4×2 / 3-col grid */}
            <Link
              href="/contact"
              className="group flex h-full flex-col justify-between rounded-[4px] border border-industrial-navy bg-industrial-navy p-6 text-pure-white shadow-[0_6px_20px_rgba(16,38,61,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-deep-steel sm:col-span-2 lg:col-span-2"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-red-on-dark">
                  Custom Requirements
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold uppercase tracking-[0.02em] text-pure-white sm:text-4xl">
                  Need a Custom Tooling or Machining Quote?
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-light-body sm:text-base">
                  Share your drawing reference, material requirement, or component
                  scope directly with ALFA Engineering in Bhosari, Pune.
                </p>
              </div>
              <div className="mt-8 inline-flex w-fit items-center gap-2 rounded-[4px] bg-engineering-red px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-pure-white transition-colors group-hover:bg-engineering-red-hover">
                <span>Start an Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </Link>
          </div>
        </ScrollReveal>

        <p className="mt-8 text-xs text-dark-body">
          Imagery shown above is representative visual material illustrating each
          service category until verified ALFA Engineering photographs are
          supplied.
        </p>
      </Container>
    </section>
  );
}
