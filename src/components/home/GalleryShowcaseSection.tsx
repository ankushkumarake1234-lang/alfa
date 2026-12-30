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
    caption: "Press tooling — representative visual",
    span: "lg:col-span-7 lg:row-span-2 aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]",
  },
  {
    src: "/images/services/cnc-wire-cut.jpg",
    alt: "Representative CNC wire cut EDM machining visual",
    caption: "Wire cut EDM — representative visual",
    span: "lg:col-span-5 aspect-[16/10]",
  },
  {
    src: "/images/services/plastic-moulds.jpg",
    alt: "Representative plastic injection mould cavity block",
    caption: "Mould tooling — representative visual",
    span: "lg:col-span-5 aspect-[16/10]",
  },
  {
    src: "/images/services/jigs-fixtures.jpg",
    alt: "Representative industrial jig and clamping fixture assembly",
    caption: "Jig and fixture — representative visual",
    span: "lg:col-span-4 aspect-[4/3]",
  },
  {
    src: "/images/services/standard-die-sets.jpg",
    alt: "Representative standard steel die set assembly",
    caption: "Die set — representative visual",
    span: "lg:col-span-4 aspect-[4/3]",
  },
  {
    src: "/images/services/jig-boring.jpg",
    alt: "Representative vertical jig boring operation visual",
    caption: "Jig boring — representative visual",
    span: "lg:col-span-4 aspect-[4/3]",
  },
] as const;

export function GalleryShowcaseSection() {
  return (
    <section
      id="gallery"
      className="relative border-b border-border-neutral bg-off-white py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Project Gallery"
          title="Representative tooling imagery"
          description="Visual direction showcasing representative tooling categories — not verified completed ALFA Engineering projects. Authentic photographs will replace these frames once supplied."
          tone="light"
          action={
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-carbon-black/25 bg-pure-white px-5 py-2.5 text-sm font-semibold text-carbon-black transition-colors hover:border-carbon-black hover:bg-carbon-black hover:text-pure-white"
            >
              <span>Open gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <ScrollReveal>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.src}
                className={`group relative overflow-hidden rounded-[24px] border border-border-neutral bg-deep-charcoal shadow-[0_8px_22px_rgba(21,23,25,0.08)] ${item.span}`}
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
                  className="absolute inset-0 bg-gradient-to-t from-carbon-black/82 via-transparent to-transparent"
                />
                <figcaption className="absolute right-5 bottom-4 left-5 text-sm font-medium text-pure-white">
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
