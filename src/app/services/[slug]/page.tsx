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
        eyebrow="Service Details"
        title={service.title}
        description={service.tagline}
      />

      <Section surface="off-white" bordered>
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-primary-text">
                Service overview
              </h2>
              <p className="mt-4 max-w-prose text-base leading-relaxed text-secondary-text sm:text-[1.0625rem]">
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
                  <span>All services</span>
                </Button>
              </div>
            </div>

            <figure className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-border-neutral bg-deep-charcoal shadow-[0_16px_38px_rgba(21,23,25,0.08)]">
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
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-secondary-text">
                <span>{service.title} — category visual</span>
                <span>Representative image · actual photo pending</span>
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section surface="grey" bordered>
        <Container>
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-carbon-black">
              <span
                className="inline-block h-2 w-2 rounded-full bg-industrial-yellow"
                aria-hidden="true"
              />
              <span>Process Workflow</span>
            </p>
            <h2 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-primary-text">
              How {service.shortTitle.toLowerCase()} are executed
            </h2>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((phase) => (
              <li
                key={phase.step}
                className="rounded-[16px] border border-border-neutral bg-pure-white p-6 shadow-[0_4px_14px_rgba(21,23,25,0.04)]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-industrial-yellow text-xs font-bold text-carbon-black">
                  {phase.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-primary-text">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary-text">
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
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-primary-text sm:text-3xl">
                Typical applications
              </h2>
              <ul className="mt-6 space-y-3.5 border-t border-border-neutral pt-6">
                {service.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-primary-text"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-industrial-yellow"
                    />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <Panel accent className="bg-off-white p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-primary-text sm:text-3xl">
                  Technical specifications
                </h2>
                <p className="mt-2 text-sm text-secondary-text">
                  {service.specsNote}
                </p>

                <dl className="mt-6 divide-y divide-border-neutral border-y border-border-neutral text-sm">
                  {service.specs.map((row) => (
                    <div
                      key={row.parameter}
                      className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-2 sm:gap-4"
                    >
                      <dt className="font-medium text-secondary-text">
                        {row.parameter}
                      </dt>
                      <dd className="font-semibold text-primary-text">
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
                    <span>Discuss {service.shortTitle} specs</span>
                    <ArrowUpRight className="h-4 w-4 text-industrial-yellow" aria-hidden="true" />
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
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-primary-text sm:text-3xl">
              Related services
            </h2>
            <Link
              href="/services"
              className="text-sm font-semibold text-primary-text underline decoration-industrial-yellow decoration-2 underline-offset-4"
            >
              Browse all 7 categories
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group flex flex-col justify-between rounded-[20px] border border-border-neutral bg-pure-white p-6 shadow-[0_6px_18px_rgba(21,23,25,0.04)] transition-all hover:-translate-y-1 hover:border-carbon-black/25"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-primary-text">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary-text">
                    {rel.tagline}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center justify-between text-sm font-semibold text-primary-text">
                  <span>View details</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-steel-grey transition-colors group-hover:bg-industrial-yellow">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
