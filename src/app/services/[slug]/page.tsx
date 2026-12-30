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

      {/* Introduction & Product Visual */}
      <Section surface="elevated" bordered>
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold uppercase tracking-[0.025em] text-white sm:text-4xl">
                Service Overview
              </h2>
              <p className="mt-5 text-base leading-relaxed text-metallic-silver sm:text-lg">
                {service.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  href={`/contact?service=${service.slug}`}
                  variant="primary"
                  size="lg"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/services" variant="outline" size="lg">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All Services</span>
                </Button>
              </div>
            </div>

            <figure className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-metallic-silver/20 bg-midnight-navy">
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
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-industrial-red"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-metallic-silver">
                <span>{service.title} — category visual</span>
                <span className="font-mono text-[11px] text-metallic-silver/80">
                  Representative image · actual photo pending
                </span>
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      {/* Manufacturing Process */}
      <Section surface="navy" bordered>
        <Container>
          <div className="max-w-2xl">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-metallic-silver">
              <span
                className="inline-block h-[2px] w-8 bg-industrial-red"
                aria-hidden="true"
              />
              <span>Process Workflow</span>
            </p>
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-white sm:text-4xl">
              How {service.shortTitle} Are Executed
            </h2>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((phase) => (
              <li
                key={phase.step}
                className="border-t-2 border-metallic-silver/25 pt-6 transition-colors hover:border-industrial-red"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-industrial-red">
                  STEP {phase.step}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-[0.04em] text-white sm:text-2xl">
                  {phase.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-metallic-silver">
                  {phase.detail}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Applications & Verified Technical Specifications */}
      <Section surface="elevated" bordered>
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-white">
                Typical Applications
              </h2>
              <ul className="mt-6 space-y-4 border-t border-metallic-silver/15 pt-6">
                {service.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-start gap-3 text-sm leading-relaxed text-metallic-silver sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-industrial-red"
                    />
                    <span className="text-white/95">{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <Panel accent corners className="p-6 sm:p-8">
                <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-white">
                  Technical Specifications
                </h2>
                <p className="mt-2 text-sm text-metallic-silver">
                  {service.specsNote}
                </p>

                <dl className="mt-6 divide-y divide-metallic-silver/15 border-y border-metallic-silver/15 text-sm">
                  {service.specs.map((row) => (
                    <div
                      key={row.parameter}
                      className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-2 sm:gap-4"
                    >
                      <dt className="font-medium text-metallic-silver">
                        {row.parameter}
                      </dt>
                      <dd className="font-semibold text-white">{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6">
                  <Button
                    href={`/contact?service=${service.slug}`}
                    variant="secondary"
                    size="md"
                  >
                    <span>Discuss Specifications for {service.shortTitle}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </Panel>
            </div>
          </div>
        </Container>
      </Section>

      {/* Related Services */}
      <Section surface="navy">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-white">
              Related Services
            </h2>
            <Link
              href="/services"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-metallic-silver hover:text-white"
            >
              Browse All 7 Categories
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group flex flex-col justify-between border border-metallic-silver/20 bg-navy-elevated p-6 transition-colors hover:border-industrial-red"
              >
                <div>
                  <span className="font-mono text-xs tracking-[0.18em] text-metallic-silver">
                    {rel.code}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.03em] text-white">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-metallic-silver">
                    {rel.tagline}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                  <span>View Service</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-industrial-red transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
