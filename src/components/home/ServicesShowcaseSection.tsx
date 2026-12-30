import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/config/company";
import { resolveServiceSlug } from "@/config/services";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function ServicesShowcaseSection() {
  const featured = COMPANY.services.slice(0, 2);
  const secondary = COMPANY.services.slice(2);

  return (
    <section
      id="services"
      className="relative scroll-mt-20 border-b border-metallic-silver/15 bg-midnight-navy py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 border-b border-metallic-silver/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-metallic-silver">
              <span
                className="inline-block h-[2px] w-8 bg-industrial-red"
                aria-hidden="true"
              />
              <span>Products &amp; Services</span>
            </p>
            <h2 className="font-display text-4xl font-bold uppercase leading-[0.96] tracking-[0.02em] text-white sm:text-5xl">
              Core Tooling &amp; Machining Capabilities
            </h2>
          </div>

          <Button href="/services" variant="outline" size="md">
            <span>Full Service Directory</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        {/* Featured Editorial Duo */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {featured.map((service) => (
            <Link
              key={service.id}
              href={`/services/${resolveServiceSlug(service.id) || service.id}`}
              className="group block"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-metallic-silver/20 bg-navy-elevated">
                {service.image ? (
                  <Image
                    src={service.image}
                    alt={`Representative ${service.title} visual`}
                    fill
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-end bg-machined-grid-dense p-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-metallic-silver">
                      Photo Placeholder · {service.placeholderImage}
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-midnight-navy/85 via-midnight-navy/20 to-transparent"
                />
                <span className="absolute bottom-4 left-5 font-mono text-xs tracking-[0.2em] text-metallic-silver">
                  {service.code}
                </span>
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-[0.03em] text-white sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-metallic-silver">
                    {service.shortDescription}
                  </p>
                </div>
                <ArrowUpRight
                  className="mt-1 h-5 w-5 shrink-0 text-industrial-red transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* Asymmetric Horizontal Ledger for remaining confirmed services */}
        <div className="mt-14 grid grid-cols-1 gap-x-10 border-t border-metallic-silver/15 lg:grid-cols-2">
          {secondary.map((service) => (
            <Link
              key={service.id}
              href={`/services/${resolveServiceSlug(service.id) || service.id}`}
              className="group grid grid-cols-12 items-center gap-4 border-b border-metallic-silver/15 py-6 transition-colors hover:bg-navy-elevated/60 sm:gap-5 sm:px-2"
            >
              <div className="relative col-span-4 aspect-[4/3] overflow-hidden border border-metallic-silver/18 bg-navy-elevated sm:col-span-3">
                {service.image ? (
                  <Image
                    src={service.image}
                    alt={`Representative ${service.title} visual`}
                    fill
                    sizes="(min-width: 1024px) 14vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-machined-grid-dense p-2.5">
                    <span className="h-1.5 w-5 bg-industrial-red" aria-hidden="true" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-metallic-silver">
                      Photo Slot
                    </span>
                  </div>
                )}
              </div>

              <div className="col-span-7 sm:col-span-8">
                <span className="font-mono text-[11px] tracking-[0.18em] text-metallic-silver">
                  {service.code}
                </span>
                <h3 className="mt-0.5 font-display text-xl font-bold uppercase tracking-[0.03em] text-white sm:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-metallic-silver sm:text-sm">
                  {service.shortDescription}
                </p>
              </div>

              <div className="col-span-1 flex justify-end">
                <ArrowUpRight
                  className="h-4 w-4 text-metallic-silver transition-colors group-hover:text-white"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-8 text-xs text-metallic-silver/85">
          All imagery above is representative visual material illustrating each
          service category until verified ALFA Engineering photography is
          supplied.
        </p>
      </Container>
    </section>
  );
}
