import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/config/company";
import { PRIMARY_NAV } from "@/config/navigation";
import { COLOR_SWATCHES } from "@/config/tokens";
import { buildPageMetadata } from "@/config/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Panel } from "@/components/ui/Panel";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SceneContainer } from "@/components/three/SceneContainer";

export const metadata = {
  ...buildPageMetadata({
    title: "Precision Tooling & Engineering",
    description: COMPANY.shortDescription,
    path: "/",
  }),
  title: {
    absolute: `${COMPANY.name} | ${COMPANY.tagline}`,
  },
};

export default function HomePage() {
  return (
    <>
      {/* Phase 1 Foundation Hero Shell */}
      <section className="relative overflow-hidden border-b border-metallic-silver/15 bg-hero-lighting bg-machined-grid">
        <Container className="py-16 sm:py-22 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="accent">Phase 1 Foundation</Badge>
                <Badge variant="default">{COMPANY.locationShort}</Badge>
              </div>

              <h1 className="mt-6 font-display text-5xl font-bold uppercase leading-[0.93] tracking-[0.02em] text-white sm:text-6xl lg:text-7xl">
                {COMPANY.name}
              </h1>

              <p className="mt-3 font-display text-xl font-medium uppercase tracking-[0.12em] text-metallic-silver sm:text-2xl">
                {COMPANY.tagline}
              </p>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-metallic-silver sm:text-lg">
                Architecture, industrial design system, reusable layout
                components, accessible forms, and route scaffolding are ready.
                The full cinematic homepage and interactive 3D showcase are
                planned for Phase 2 upon approval.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href="/services" variant="primary" size="lg">
                  <span>View Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/contact" variant="outline" size="lg">
                  <span>Contact Us</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SceneContainer
                label="Placeholder slot reserved for Phase 2 interactive 3D hero scene"
                className="border-metallic-silver/25"
                fallback={
                  <MediaPlaceholder
                    kind="model"
                    aspect="4/3"
                    label="Hero 3D / Visual Slot"
                    expectedPath="/models/*.glb or /images/hero/"
                    description="Placeholder frame reserved for a verified company photograph or optimized GLB 3D tooling assembly in Phase 2."
                    className="border-0"
                  />
                }
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Core Services Index (verified titles only) */}
      <Section id="services-overview" surface="elevated" bordered>
        <Container>
          <SectionHeading
            eyebrow="Service Scope"
            title="Core Engineering Services"
            description="Listed strictly from verified ALFA Engineering service information. Detailed capabilities, specifications, and company photographs will be added in Phase 2."
            action={
              <Button href="/services" variant="outline" size="md">
                <span>All Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY.services.map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group relative flex min-h-36 flex-col justify-between border border-metallic-silver/18 bg-midnight-navy p-5 transition-colors duration-150 hover:border-industrial-red hover:bg-navy-panel"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.14em] text-metallic-silver">
                    {service.code}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-metallic-silver transition-colors group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold uppercase tracking-[0.04em] text-white sm:text-2xl">
                  {service.title}
                </h3>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Design System Foundation Preview */}
      <Section id="design-system" surface="navy" bordered>
        <Container>
          <SectionHeading
            eyebrow="Design System"
            title="Industrial Visual Language"
            description="Centralized tokens mirrored in src/config/tokens.ts and src/app/globals.css."
          />

          {/* Color Palette */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {COLOR_SWATCHES.map((swatch) => (
              <Panel key={swatch.hex} className="flex flex-col gap-4 p-4 sm:p-5">
                <div
                  className="h-16 w-full border border-white/15"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-display text-lg font-bold uppercase tracking-[0.04em] text-white">
                    {swatch.name}
                  </p>
                  <p className="font-mono text-xs text-white/90">{swatch.hex}</p>
                  <p className="text-xs leading-relaxed text-metallic-silver">
                    {swatch.role}
                  </p>
                </div>
              </Panel>
            ))}
          </div>

          {/* Typography & Controls */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Panel corners className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-metallic-silver">
                <Layers className="h-4 w-4 text-industrial-red" aria-hidden="true" />
                <span>Typography Pairing</span>
              </div>
              <div className="mt-5 space-y-4">
                <div>
                  <p className="text-xs font-mono text-metallic-silver">
                    Barlow Condensed — Display Headlines
                  </p>
                  <p className="mt-1 font-display text-3xl font-bold uppercase tracking-[0.03em] text-white sm:text-4xl">
                    Precision Engineered Tooling
                  </p>
                </div>
                <div className="border-t border-metallic-silver/15 pt-4">
                  <p className="text-xs font-mono text-metallic-silver">
                    Inter — Body & Technical Copy
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-metallic-silver sm:text-base">
                    Clean, legible sans-serif typography for technical
                    specifications, navigation, accessible forms, and industrial
                    B2B documentation.
                  </p>
                </div>
              </div>
            </Panel>

            <Panel accent className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-metallic-silver">
                  <ShieldCheck
                    className="h-4 w-4 text-industrial-red"
                    aria-hidden="true"
                  />
                  <span>Component Primitives</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button variant="primary" size="sm">
                    Primary
                  </Button>
                  <Button variant="secondary" size="sm">
                    Secondary
                  </Button>
                  <Button variant="outline" size="sm">
                    Outline
                  </Button>
                  <Button variant="ghost" size="sm">
                    Ghost
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-metallic-silver/15 pt-4">
                <Badge variant="default">Default</Badge>
                <Badge variant="accent">Accent</Badge>
                <Badge variant="placeholder">Placeholder Visual</Badge>
                <Badge variant="metallic">Metallic</Badge>
              </div>
            </Panel>
          </div>
        </Container>
      </Section>

      {/* Route Map */}
      <Section id="routes" surface="grid">
        <Container>
          <SectionHeading
            eyebrow="App Router Structure"
            title="Phase 1 Route Index"
            description="All seven required routes are scaffolded with SEO metadata, consistent landmarks, and responsive layouts."
          />

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PRIMARY_NAV.map((route) => (
              <li key={route.href}>
                <Link
                  href={route.href}
                  className="flex items-center justify-between border border-metallic-silver/20 bg-navy-elevated px-5 py-4 transition-colors hover:border-white hover:bg-deep-blue/45"
                >
                  <div>
                    <span className="block font-display text-lg font-bold uppercase tracking-[0.06em] text-white">
                      {route.label}
                    </span>
                    <span className="font-mono text-xs text-metallic-silver">
                      {route.href}
                    </span>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-industrial-red"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
