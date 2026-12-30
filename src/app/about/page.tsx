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

      {/* Company Introduction */}
      <Section surface="elevated" bordered>
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-6">
              <h2 className="font-display text-3xl font-bold uppercase tracking-[0.025em] text-white sm:text-4xl">
                Tooling Expertise Built Around Customer Drawings
              </h2>
              <p className="text-base leading-relaxed text-metallic-silver sm:text-lg">
                {COMPANY.name} operates from {COMPANY.address.line1},{" "}
                {COMPANY.address.line2}, focusing on press tools, plastic
                moulds, jigs &amp; fixtures, standard die sets, mould bases,
                precision tool room work, jig boring, and CNC wire cut jobs.
              </p>
              <p className="text-base leading-relaxed text-metallic-silver">
                Every enquiry starts with understanding component geometry,
                functional datums, and practical production handling so that
                tooling assemblies fit cleanly and remain straightforward to
                maintain.
              </p>

              <dl className="grid grid-cols-1 gap-5 border-t border-metallic-silver/15 pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-metallic-silver">
                    Location
                  </dt>
                  <dd className="mt-1 font-display text-xl font-semibold uppercase tracking-[0.04em] text-white">
                    {COMPANY.locationShort}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-metallic-silver">
                    Primary Focus
                  </dt>
                  <dd className="mt-1 font-display text-xl font-semibold uppercase tracking-[0.04em] text-white">
                    Tooling &amp; Precision Machining
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-4 pt-2">
                <Button href="/services" variant="primary" size="md">
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/contact" variant="outline" size="md">
                  <span>Contact Our Team</span>
                </Button>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <figure>
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-metallic-silver/20 bg-midnight-navy">
                  <Image
                    src="/images/gallery/workshop-editorial.jpg"
                    alt="Representative dark industrial tool room workshop interior"
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-industrial-red"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-metallic-silver">
                  Representative workshop visual — original factory photograph
                  slot pending upload.
                </figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </Section>

      {/* Engineering Expertise & Manufacturing Approach */}
      <Section surface="navy" bordered>
        <Container>
          <div className="max-w-2xl">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-metallic-silver">
              <span
                className="inline-block h-[2px] w-8 bg-industrial-red"
                aria-hidden="true"
              />
              <span>How We Work</span>
            </p>
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-white sm:text-4xl">
              Engineering &amp; Manufacturing Approach
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="border-t-2 border-metallic-silver/25 pt-6 transition-colors hover:border-industrial-red"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-industrial-red">
                  {pillar.code}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.03em] text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-metallic-silver sm:text-base">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Confirmed History, Vision & Mission Slots (no invented claims) */}
      <Section surface="elevated" bordered>
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Panel accent className="flex flex-col justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-metallic-silver">
                  Company History
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.04em] text-white">
                  Milestones Pending Confirmation
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-metallic-silver">
                  Founding year, growth timeline, and leadership notes are
                  intentionally omitted until supplied and approved by{" "}
                  {COMPANY.name}.
                </p>
              </div>
            </Panel>

            <Panel className="flex flex-col justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-metallic-silver">
                  Vision Statement
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.04em] text-white">
                  Reserved for Confirmed Copy
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-metallic-silver">
                  Space prepared for {COMPANY.name}&apos;s official long-term
                  vision statement once confirmed.
                </p>
              </div>
            </Panel>

            <Panel className="flex flex-col justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-metallic-silver">
                  Mission Statement
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.04em] text-white">
                  Reserved for Confirmed Copy
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-metallic-silver">
                  Space prepared for {COMPANY.name}&apos;s official mission and
                  customer commitment statement once confirmed.
                </p>
              </div>
            </Panel>
          </div>
        </Container>
      </Section>

      {/* Original Factory Imagery Slots */}
      <Section surface="navy">
        <Container>
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-white">
              Original Factory Photography Slots
            </h2>
            <p className="mt-2 text-sm text-metallic-silver">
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
