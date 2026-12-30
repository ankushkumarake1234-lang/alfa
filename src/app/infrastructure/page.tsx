import { COMPANY } from "@/config/company";
import { buildPageMetadata } from "@/config/seo";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Panel } from "@/components/ui/Panel";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

export const metadata = buildPageMetadata({
  title: "Infrastructure",
  description: `Shop-floor and equipment layout shell for ${COMPANY.name}, Bhosari, Pune.`,
  path: "/infrastructure",
});

export default function InfrastructurePage() {
  return (
    <>
      <PageIntro
        breadcrumbLabel="Infrastructure"
        eyebrow="Facility & Equipment"
        title="Infrastructure Overview"
        description="Placeholder layout awaiting the verified machine list, floor capacity details, and authentic shop-floor photography from ALFA Engineering."
      />

      <Section surface="elevated">
        <Container>
          <Panel accent className="mb-8">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-white">
              Machine Data Pending Verification
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-metallic-silver sm:text-base">
              No machine brands, models, table sizes, or tonnage capacities are
              listed here yet. Once provided by ALFA Engineering, Phase 2 will
              present a structured equipment directory paired with real photos.
            </p>
          </Panel>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <MediaPlaceholder
              kind="photo"
              aspect="4/3"
              label="Shop Floor Overview"
              expectedPath="/images/infrastructure/shop-floor.jpg"
              description="Reserved for real workshop photography."
            />
            <MediaPlaceholder
              kind="photo"
              aspect="4/3"
              label="Tool Room Section"
              expectedPath="/images/infrastructure/tool-room.jpg"
              description="Reserved for verified tool room photography."
            />
            <MediaPlaceholder
              kind="video"
              aspect="4/3"
              label="Machining Process Reel"
              expectedPath="/videos/infrastructure-overview.mp4"
              description="Optional short muted shop-floor video loop."
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
