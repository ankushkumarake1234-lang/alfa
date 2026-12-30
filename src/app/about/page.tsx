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

      <Section surface="white" bordered>
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-dark-heading sm:text-4xl">
                Tooling Expertise Built Around Customer Drawings
              </h2>
              <p className="text-base leading-relaxed text-dark-body sm:text-lg">
                {COMPANY.name} operates from {COMPANY.address.line1},{" "}
                {COMPANY.address.line2}, focusing on press tools, plastic
                moulds, jigs &amp; fixtures, standard die sets, mould bases,
                precision tool room work, jig boring, and CNC wire cut jobs.
              </p>
              <p className="text-base leading-relaxed text-dark-body">
                Every enquiry starts with understanding component geometry,
                functional datums, and practical production handling so that
                tooling assemblies fit cleanly and remain straightforward to
                maintain.
              </p>

              <dl className="grid grid-cols-1 gap-5 border-t border-border-light pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-dark-body">
                    Location
                  </dt>
                  <dd className="mt-1 font-display text-xl font-bold uppercase tracking-[0.03em] text-dark-heading">
                    {COMPANY.locationShort}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-dark-body">
                    Primary Focus
                  </dt>
                  <dd className="mt-1 font-display text-xl font-bold uppercase tracking-[0.03em] text-dark-heading">
                    Tooling &amp; Precision Machining
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Button href="/services" variant="primary" size="md">
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/contact" variant="outline-dark" size="md">
                  <span>Contact Our Team</span>
                </Button>
              </div>
            </div>

            <figure className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-border-light bg-metallic-grey shadow-[0_14px_34px_rgba(16,38,61,0.1)]">
                <Image
                  src="/images/gallery/workshop-editorial.jpg"
                  alt="Representative dark industrial tool room workshop interior"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-dark-body">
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
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-dark-body">
              <span
                className="inline-block h-[2px] w-8 bg-engineering-red"
                aria-hidden="true"
              />
              <span>How We Work</span>
            </p>
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-dark-heading sm:text-4xl">
              Engineering &amp; Manufacturing Approach
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ABOUT_PILLARS.map((pillar) => (
              <Panel key={pillar.code} accent>
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-engineering-red">
                  {pillar.code}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.025em] text-dark-heading">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dark-body sm:text-base">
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
            <Panel accent className="bg-metallic-grey">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-engineering-red">
                Company History
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.03em] text-dark-heading">
                Milestones Pending Confirmation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-dark-body">
                Founding year, growth timeline, and leadership notes are
                intentionally omitted until supplied and approved by{" "}
                {COMPANY.name}.
              </p>
            </Panel>

            <Panel className="bg-metallic-grey">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-dark-body">
                Vision Statement
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.03em] text-dark-heading">
                Reserved for Confirmed Copy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-dark-body">
                Space prepared for {COMPANY.name}&apos;s official long-term
                vision statement once confirmed.
              </p>
            </Panel>

            <Panel className="bg-metallic-grey">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-dark-body">
                Mission Statement
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.03em] text-dark-heading">
                Reserved for Confirmed Copy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-dark-body">
                Space prepared for {COMPANY.name}&apos;s official mission and
                customer commitment statement once confirmed.
              </p>
            </Panel>
          </div>
        </Container>
      </Section>

      <Section surface="grey">
        <Container>
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-dark-heading">
              Original Factory Photography Slots
            </h2>
            <p className="mt-2 text-sm text-dark-body">
              Replace these dedicated placeholders with verified exterior,
              workshop, and team photographs from Bhosari, Pune.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <MediaPlaceholder
              kind="photo"
              aspect="16/9"
              label="Facility Exterior & Signage"
              expectedPath="/images/gallery/about-facility.jpg"
              description="Reserved for verified exterior photograph of the Bhosari workshop."
            />
            <MediaPlaceholder
              kind="photo"
              aspect="16/9"
              label="Tool Room Floor & Team"
              expectedPath="/images/gallery/about-team.jpg"
              description="Reserved for authentic inside-workshop photograph."
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
