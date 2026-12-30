import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const GALLERY_ITEMS = [
  {
    src: "/images/services/press-tools.jpg",
    alt: "Representative progressive steel press tool die assembly",
    caption: "Press Tooling — Representative Visual",
    span: "lg:col-span-7 lg:row-span-2 aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]",
  },
  {
    src: "/images/services/cnc-wire-cut.jpg",
    alt: "Representative CNC wire cut EDM machining visual",
    caption: "Wire Cut EDM — Representative Visual",
    span: "lg:col-span-5 aspect-[16/10]",
  },
  {
    src: "/images/services/plastic-moulds.jpg",
    alt: "Representative plastic injection mould cavity block",
    caption: "Mould Tooling — Representative Visual",
    span: "lg:col-span-5 aspect-[16/10]",
  },
  {
    src: "/images/services/jigs-fixtures.jpg",
    alt: "Representative industrial jig and clamping fixture assembly",
    caption: "Jig & Fixture — Representative Visual",
    span: "lg:col-span-4 aspect-[4/3]",
  },
  {
    src: "/images/services/standard-die-sets.jpg",
    alt: "Representative standard steel die set assembly",
    caption: "Die Set — Representative Visual",
    span: "lg:col-span-4 aspect-[4/3]",
  },
  {
    src: "/images/services/jig-boring.jpg",
    alt: "Representative vertical jig boring operation visual",
    caption: "Jig Boring — Representative Visual",
    span: "lg:col-span-4 aspect-[4/3]",
  },
] as const;

export function GalleryShowcaseSection() {
  return (
    <section
      id="gallery"
      className="relative border-b border-border-light bg-metallic-grey py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Product Gallery"
          title="Representative Tooling Imagery"
          description="Visual direction showcasing representative tooling categories — not verified completed ALFA Engineering projects. Authentic photographs will replace these frames once supplied."
          tone="light"
          action={
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-dark-heading transition-colors hover:text-engineering-red"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4 text-engineering-red" aria-hidden="true" />
            </Link>
          }
        />

        <ScrollReveal>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.src}
                className={`group relative overflow-hidden rounded-[4px] border border-border-light bg-industrial-navy shadow-[0_6px_18px_rgba(16,38,61,0.08)] ${item.span}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-midnight-black/82 via-transparent to-transparent"
                />
                <figcaption className="absolute right-4 bottom-3.5 left-4 text-xs font-semibold uppercase tracking-[0.12em] text-pure-white">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
