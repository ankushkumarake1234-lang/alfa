import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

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
      className="relative border-b border-metallic-silver/15 bg-midnight-navy py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-metallic-silver">
              <span
                className="inline-block h-[2px] w-8 bg-industrial-red"
                aria-hidden="true"
              />
              <span>Project Gallery</span>
            </p>
            <h2 className="font-display text-4xl font-bold uppercase leading-[0.96] tracking-[0.02em] text-white sm:text-5xl">
              Representative Tooling Imagery
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-metallic-silver sm:text-base">
              Visual direction showcasing representative tooling categories —{" "}
              <span className="text-white">
                not verified completed ALFA Engineering projects
              </span>
              . Authentic project photographs will replace these frames in Phase 3.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-metallic-silver"
          >
            <span>Open Gallery Archive</span>
            <ArrowRight className="h-4 w-4 text-industrial-red" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric photographic mosaic */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.src}
              className={`group relative overflow-hidden border border-metallic-silver/18 bg-navy-elevated ${item.span}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-midnight-navy/85 via-transparent to-transparent"
              />
              <figcaption className="absolute right-4 bottom-3.5 left-4 flex items-center justify-between gap-2 text-xs font-medium uppercase tracking-[0.12em] text-white">
                <span>{item.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
