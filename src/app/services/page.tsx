import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/config/company";
import { SERVICE_DETAILS } from "@/config/services";
import { buildPageMetadata } from "@/config/seo";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export const metadata = buildPageMetadata({
  title: "Services",
  description: `Explore the seven core tooling and machining services offered by ${COMPANY.name} in Bhosari, Pune: Press Tools, Plastic Moulds, Jigs & Fixtures, Standard Die Sets & Mould Bases, Precision Tool Room Work, Jig Boring, and CNC Wire Cut Jobs.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        breadcrumbLabel="Services"
        eyebrow="Products & Services"
        title="Precision tooling and machining services"
        description="Select any service category below to review process stages, typical applications, specification status, and request a pre-populated quotation."
      />

      <Section surface="grey">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_DETAILS.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                className="relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[20px] border border-border-neutral bg-pure-white shadow-[0_6px_22px_rgba(21,23,25,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-carbon-black/25 hover:shadow-[0_14px_30px_rgba(21,23,25,0.1)]"
              >
                {service.anchorIds
                  .filter((anchor) => anchor !== service.slug)
                  .map((anchor) => (
                    <span
                      key={anchor}
                      id={anchor}
                      className="pointer-events-none absolute -top-28"
                      aria-hidden="true"
                    />
                  ))}

                <Link
                  href={`/services/${service.slug}`}
                  className="group relative aspect-[4/3] w-full overflow-hidden bg-deep-charcoal"
                >
                  {service.image ? (
                    <Image
                      src={service.image}
                      alt={`Representative ${service.title} visual`}
                      fill
                      sizes="(min-width: 1024px) 31vw, (min-width: 768px) 47vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : null}
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-[1.4rem] font-semibold leading-snug tracking-[-0.015em] text-primary-text">
                    <Link
                      href={`/services/${service.slug}`}
                      className="transition-colors hover:text-secondary-text"
                    >
                      {service.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-secondary-text">
                    {service.tagline}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border-neutral pt-4">
                    <Button
                      href={`/services/${service.slug}`}
                      variant="primary"
                      size="sm"
                    >
                      <span>View details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                    <Button
                      href={`/contact?service=${service.slug}`}
                      variant="outline-dark"
                      size="sm"
                    >
                      <span>Quote</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs text-secondary-text">
            Imagery shown on this directory is representative visual material
            until verified ALFA Engineering photographs are provided.
          </p>
        </Container>
      </Section>
    </>
  );
}
