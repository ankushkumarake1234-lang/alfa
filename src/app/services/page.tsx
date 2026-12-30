import { COMPANY } from "@/config/company";
import { buildPageMetadata } from "@/config/seo";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Panel } from "@/components/ui/Panel";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { Button } from "@/components/ui/Button";

export const metadata = buildPageMetadata({
  title: "Services",
  description: `Engineering and tooling services offered by ${COMPANY.name}: Press Tools, Plastic Moulds, Jigs & Fixtures, Standard Die Sets, Mould Bases, Precision Tool Room Work, Jig Boring, and CNC Wire Cut Jobs.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        breadcrumbLabel="Services"
        eyebrow="Engineering Offerings"
        title="Tooling & Machining Services"
        description="The eight core services confirmed for ALFA Engineering. Technical specifications, process notes, photographs, and optional 3D GLB previews will be populated in Phase 2."
      />

      <Section surface="elevated">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {COMPANY.services.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-28"
              >
                <Panel corners className="flex h-full flex-col gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs tracking-[0.16em] text-industrial-red">
                        SERVICE {service.code}
                      </span>
                      <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.03em] text-white sm:text-3xl">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <MediaPlaceholder
                    kind="photo"
                    aspect="16/9"
                    label={`${service.title} — Media Slot`}
                    expectedPath={service.placeholderImage}
                    description={`Reserved for verified photograph (optional 3D slot: ${service.modelSlot}).`}
                  />

                  <p className="text-sm leading-relaxed text-metallic-silver">
                    {service.summary}
                  </p>

                  <div className="mt-auto pt-2">
                    <Button href="/contact" variant="outline" size="sm">
                      Enquire About {service.title}
                    </Button>
                  </div>
                </Panel>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
