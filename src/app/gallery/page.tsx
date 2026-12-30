import { COMPANY } from "@/config/company";
import { buildPageMetadata } from "@/config/seo";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

export const metadata = buildPageMetadata({
  title: "Gallery",
  description: `Project and facility media gallery shell for ${COMPANY.name}.`,
  path: "/gallery",
});

const GALLERY_SLOTS = [
  {
    label: "Press Tools — Gallery Slot",
    path: "/images/gallery/press-tools-01.jpg",
    kind: "photo" as const,
  },
  {
    label: "Plastic Moulds — Gallery Slot",
    path: "/images/gallery/plastic-moulds-01.jpg",
    kind: "photo" as const,
  },
  {
    label: "Jigs & Fixtures — Gallery Slot",
    path: "/images/gallery/jigs-fixtures-01.jpg",
    kind: "photo" as const,
  },
  {
    label: "Die Sets & Mould Bases — Slot",
    path: "/images/gallery/die-sets-01.jpg",
    kind: "photo" as const,
  },
  {
    label: "CNC Wire Cut — Gallery Slot",
    path: "/images/gallery/cnc-wire-cut-01.jpg",
    kind: "photo" as const,
  },
  {
    label: "Interactive 3D Showcase — Slot",
    path: "/models/tooling-showcase.glb",
    kind: "model" as const,
  },
];

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        breadcrumbLabel="Gallery"
        eyebrow="Media Archive"
        title="Project & Tooling Gallery"
        description="Every frame below is explicitly marked as a placeholder awaiting authentic ALFA Engineering photographs or optimized 3D GLB assets."
      />

      <Section surface="elevated">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_SLOTS.map((slot) => (
              <MediaPlaceholder
                key={slot.path}
                kind={slot.kind}
                aspect="4/3"
                label={slot.label}
                expectedPath={slot.path}
                description="Placeholder frame — replace with verified company media."
              />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
