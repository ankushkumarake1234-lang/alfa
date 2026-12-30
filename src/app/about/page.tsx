import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/config/company";
import { ABOUT_PILLARS } from "@/config/internal-pages";
import { buildPageMetadata } from "@/config/seo";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Panel } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

export const metadata = buildPageMetadata({
  title: "About",
  description: `Learn about ${COMPANY.name} in ${COMPANY.locationShort} — engineering expertise, manufacturing approach, and core tooling services.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro
        breadcrumbLabel="About"
        eyebrow="Company Profile"
        title={`About ${COMPANY.name}`}
        description="Precision tooling and machining support based in Bhosari, Pune — serving industrial requirements with focused engineering discipline."
      />

      <Section surface="off-white" bordered>
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold leading-[1.1] tracking-[-0.02em] text-primary-text">
                Tooling expertise built around customer drawings
              </h2>
              <p className="max-w-prose text-base leading-relaxed text-secondary-text sm:text-[1.0625rem]">
                {COMPANY.name} operates from {COMPANY.address.line1},{" "}
                {COMPANY.address.line2}, focusing on press tools, plastic
                moulds, jigs &amp; fixtures, standard die sets, mould bases,
                precision tool room work, jig boring, and CNC wire cut jobs.
              </p>
              <p className="max-w-prose text-base leading-relaxed text-secondary-text">
                Every enquiry starts with understanding component geometry,
                functional datums, and practical production handling so that
                tooling assemblies fit cleanly and remain straightforward to
                maintain.
              </p>

              <dl className="grid grid-cols-1 gap-5 border-t border-border-neutral pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-secondary-text">
                    Location
                  </dt>
                  <dd className="mt-1 font-display text-lg font-semibold text-primary-text">
                    {COMPANY.locationShort}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-secondary-text">
                    Primary focus
                  </dt>
                  <dd className="mt-1 font-display text-lg font-semibold text-primary-text">
                    Tooling &amp; precision machining
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Button href="/services" variant="primary" size="md">
                  <span>Explore services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/contact" variant="outline-dark" size="md">
                  <span>Contact our team</span>
                </Button>
              </div>
            </div>

            <figure className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-border-neutral bg-steel-grey shadow-[0_16px_38px_rgba(21,23,25,0.08)]">
                <Image
                  src="/images/gallery/workshop-editorial.jpg"
                  alt="Representative dark industrial tool room workshop interior"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-secondary-text">
                Representative workshop visual — original factory photograph
                slot pending upload.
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
              <span>How We Work</span>
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold tracking-[-0.02em] text-primary-text">
              Engineering and manufacturing approach
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ABOUT_PILLARS.map((pillar) => (
              <Panel key={pillar.code} accent>
                <h3 className="font-display text-xl font-semibold text-primary-text">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-secondary-text">
                  {pillar.description}
                </p>
              </Panel>
            ))}
          </div>
        </Container>
      </Section>

      <Section surface="white" bordered>
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Panel accent className="bg-off-white">
              <p className="text-xs font-semibold text-secondary-text">
                Company history
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-primary-text">
                Milestones pending confirmation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary-text">
                Founding year, growth timeline, and leadership notes are
                intentionally omitted until supplied and approved by{" "}
                {COMPANY.name}.
              </p>
            </Panel>

            <Panel className="bg-off-white">
              <p className="text-xs font-semibold text-secondary-text">
                Vision statement
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-primary-text">
                Reserved for confirmed copy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary-text">
                Space prepared for {COMPANY.name}&apos;s official long-term
                vision statement once confirmed.
              </p>
            </Panel>

            <Panel className="bg-off-white">
              <p className="text-xs font-semibold text-secondary-text">
                Mission statement
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-primary-text">
                Reserved for confirmed copy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary-text">
                Space prepared for {COMPANY.name}&apos;s official mission and
                customer commitment statement once confirmed.
              </p>
            </Panel>
          </div>
        </Container>
      </Section>

      <Section surface="off-white">
        <Container>
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-primary-text sm:text-3xl">
              Original factory photography slots
            </h2>
            <p className="mt-2 text-sm text-secondary-text">
              Replace these dedicated placeholders with verified exterior,
              workshop, and team photographs from Bhosari, Pune.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <MediaPlaceholder
              kind="photo"
              aspect="16/9"
              label="Facility exterior and signage"
              expectedPath="/images/gallery/about-facility.jpg"
              description="Reserved for verified exterior photograph of the Bhosari workshop."
            />
            <MediaPlaceholder
              kind="photo"
              aspect="16/9"
              label="Tool room floor and team"
              expectedPath="/images/gallery/about-team.jpg"
              description="Reserved for authentic inside-workshop photograph."
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
