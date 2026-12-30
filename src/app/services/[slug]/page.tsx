import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/config/company";
import { SERVICE_DETAILS, getServiceBySlug } from "@/config/services";
import { buildPageMetadata } from "@/config/seo";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";

export function generateStaticParams() {
  return SERVICE_DETAILS.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found",
      description: `Service detail page for ${COMPANY.name}.`,
      path: `/services/${slug}`,
    });
  }
  return buildPageMetadata({
    title: service.title,
    description: `${service.title} at ${COMPANY.name}, Bhosari, Pune. ${service.tagline}`,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = service.relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <PageIntro
        breadcrumbLabel={service.shortTitle}
        parentBreadcrumb={{ label: "Services", href: "/services" }}
        eyebrow={`Service ${service.code}`}
        title={service.title}
        description={service.tagline}
      />

      <Section surface="white" bordered>
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-dark-heading sm:text-4xl">
                Service Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-dark-body sm:text-lg">
                {service.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button
                  href={`/contact?service=${service.slug}`}
                  variant="primary"
                  size="lg"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/services" variant="outline-dark" size="lg">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All Services</span>
                </Button>
              </div>
            </div>

            <figure className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-border-light bg-industrial-navy shadow-[0_14px_34px_rgba(16,38,61,0.1)]">
                {service.image ? (
                  <Image
                    src={service.image}
                    alt={`Representative visual for ${service.title}`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover"
                  />
                ) : null}
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-dark-body">
                <span>{service.title} — category visual</span>
                <span className="font-mono text-[11px]">
                  Representative image · actual photo pending
                </span>
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section surface="grey" bordered>
        <Container>
          <div className="max-w-2xl">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-dark-body">
              <span
                className="inline-block h-[2px] w-8 bg-engineering-red"
                aria-hidden="true"
              />
              <span>Process Workflow</span>
            </p>
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-dark-heading sm:text-4xl">
              How {service.shortTitle} Are Executed
            </h2>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((phase) => (
              <li
                key={phase.step}
                className="rounded-[4px] border-t-2 border-t-engineering-red border-x border-b border-x-border-light border-b-border-light bg-pure-white p-6 shadow-[0_4px_14px_rgba(16,38,61,0.05)]"
              >
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-engineering-red">
                  STEP {phase.step}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-[0.025em] text-dark-heading sm:text-2xl">
                  {phase.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-dark-body">
                  {phase.detail}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section surface="white" bordered>
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-dark-heading">
                Typical Applications
              </h2>
              <ul className="mt-6 space-y-3.5 border-t border-border-light pt-6">
                {service.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-start gap-3 text-sm leading-relaxed text-dark-heading sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-engineering-red"
                    />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <Panel accent className="bg-metallic-grey p-6 sm:p-8">
                <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-dark-heading">
                  Technical Specifications
                </h2>
                <p className="mt-2 text-sm text-dark-body">
                  {service.specsNote}
                </p>

                <dl className="mt-6 divide-y divide-border-light border-y border-border-light text-sm">
                  {service.specs.map((row) => (
                    <div
                      key={row.parameter}
                      className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-2 sm:gap-4"
                    >
                      <dt className="font-medium text-dark-body">
                        {row.parameter}
                      </dt>
                      <dd className="font-semibold text-dark-heading">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6">
                  <Button
                    href={`/contact?service=${service.slug}`}
                    variant="secondary"
                    size="md"
                  >
                    <span>Discuss {service.shortTitle} Specs</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </Panel>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="grey">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-dark-heading">
              Related Services
            </h2>
            <Link
              href="/services"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-dark-heading hover:text-engineering-red"
            >
              Browse All 7 Categories
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group flex flex-col justify-between rounded-[4px] border border-border-light bg-pure-white p-6 shadow-[0_6px_18px_rgba(16,38,61,0.05)] transition-all hover:-translate-y-0.5 hover:border-industrial-navy/35"
              >
                <div>
                  <span className="font-mono text-xs font-semibold tracking-[0.16em] text-engineering-red">
                    {rel.code}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.025em] text-dark-heading">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-dark-body">
                    {rel.tagline}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-dark-heading group-hover:text-engineering-red">
                  <span>View Service</span>
                  <ArrowUpRight className="h-4 w-4 text-engineering-red" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
