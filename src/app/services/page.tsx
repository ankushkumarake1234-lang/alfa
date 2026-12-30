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
        eyebrow="Engineering Offerings"
        title="Precision Tooling & Machining Services"
        description="Select any service category below to review process stages, typical applications, specification status, and request a pre-populated quotation."
      />

      <Section surface="grey">
        <Container>
          <div className="space-y-8">
            {SERVICE_DETAILS.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                className="relative scroll-mt-28 overflow-hidden rounded-[4px] border border-border-light bg-pure-white p-6 shadow-[0_6px_22px_rgba(16,38,61,0.06)] sm:p-8"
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

                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-industrial-navy lg:col-span-4"
                  >
                    {service.image ? (
                      <Image
                        src={service.image}
                        alt={`Representative ${service.title} visual`}
                        fill
                        sizes="(min-width: 1024px) 32vw, 100vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : null}
                  </Link>

                  <div className="lg:col-span-8">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-engineering-red">
                      Service {service.code}
                    </p>
                    <h2 className="mt-1.5 font-display text-3xl font-bold uppercase tracking-[0.02em] text-dark-heading sm:text-4xl">
                      <Link
                        href={`/services/${service.slug}`}
                        className="transition-colors hover:text-engineering-red"
                      >
                        {service.title}
                      </Link>
                    </h2>
                    <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-dark-body">
                      {service.tagline}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-dark-heading sm:grid-cols-2">
                      {service.applications.slice(0, 2).map((app) => (
                        <li key={app} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-engineering-red"
                          />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-3.5">
                      <Button
                        href={`/services/${service.slug}`}
                        variant="primary"
                        size="md"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                      <Button
                        href={`/contact?service=${service.slug}`}
                        variant="outline-dark"
                        size="md"
                      >
                        <span>Request a Quote</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs text-dark-body">
            Imagery shown on this directory is representative visual material
            until verified ALFA Engineering photographs are provided.
          </p>
        </Container>
      </Section>
    </>
  );
}
