import { COMPANY } from "@/config/company";
import { buildPageMetadata } from "@/config/seo";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const metadata = buildPageMetadata({
  title: "Gallery",
  description: `Filterable industrial tooling, machining, and facility visual archive for ${COMPANY.name}.`,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        breadcrumbLabel="Gallery"
        eyebrow="Media Archive"
        title="Tooling and machining gallery"
        description="Filter representative visuals by category and open any image in the accessible full-screen viewer. All images shown are representative visuals awaiting verified ALFA Engineering photographs."
      />

      <Section surface="off-white">
        <Container>
          <GalleryClient />
        </Container>
      </Section>
    </>
  );
}
