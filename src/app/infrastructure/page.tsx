import Image from "next/image";
import { COMPANY } from "@/config/company";
import { EDITABLE_MACHINES } from "@/config/internal-pages";
import { buildPageMetadata } from "@/config/seo";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Panel } from "@/components/ui/Panel";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { Button } from "@/components/ui/Button";

export const metadata = buildPageMetadata({
  title: "Infrastructure",
  description: `Manufacturing facility overview and editable machine directory for ${COMPANY.name}, Bhosari, Pune.`,
  path: "/infrastructure",
});

export default function InfrastructurePage() {
  return (
    <>
      <PageIntro
        breadcrumbLabel="Infrastructure"
        eyebrow="Facility & Equipment"
        title="Infrastructure & Machinery"
        description="Structured equipment directory and facility layout awaiting verified machine brands, table sizes, quantities, and original shop-floor photographs."
      />

      {/* Facility Overview */}
      <Section surface="elevated" bordered>
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Panel accent corners className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold uppercase tracking-[0.025em] text-white">
                Manufacturing Facility Overview
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-metallic-silver sm:text-base">
                Located at {COMPANY.address.full}, the workshop supports core
                tooling and machining workflows including press tools, plastic
                moulds, jigs &amp; fixtures, standard die sets, mould bases,
                precision tool room work, jig boring, and CNC wire cut jobs.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-metallic-silver">
                Specific floor area measurements, overhead crane capacities, and
                machine specifications are intentionally left unstated until
                verified records are provided by {COMPANY.name}.
              </p>
              <div className="mt-7">
                <Button href="/contact" variant="outline" size="md">
                  Request Facility Details
                </Button>
              </div>
            </Panel>

            <div className="lg:col-span-6">
              <MediaPlaceholder
                kind="photo"
                aspect="16/9"
                label="Verified Shop Floor Photograph"
                expectedPath="/images/infrastructure/shop-floor.jpg"
                description="Primary placeholder reserved for an original wide-angle ALFA Engineering workshop photo."
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Equipment Description Cards */}
      <Section surface="navy" bordered>
        <Container>
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-metallic-silver">
              <span
                className="inline-block h-[2px] w-8 bg-industrial-red"
                aria-hidden="true"
              />
              <span>Equipment Sections</span>
            </p>
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-white sm:text-4xl">
              Machinery Gallery &amp; Descriptions
            </h2>
            <p className="mt-3 text-sm text-metallic-silver">
              Images below are representative visuals illustrating each process
              section — replace with actual machine photos when available.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDITABLE_MACHINES.map((machine) => (
              <Panel key={machine.id} corners className="flex flex-col gap-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-metallic-silver/18 bg-midnight-navy">
                  {machine.image ? (
                    <Image
                      src={machine.image}
                      alt={`Representative visual for ${machine.equipmentName}`}
                      fill
                      sizes="(min-width: 768px) 46vw, 100vw"
                      className="object-cover"
                    />
                  ) : null}
                  <span className="absolute bottom-3 left-3 bg-midnight-navy/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-metallic-silver">
                    Representative · Replace with {machine.expectedImagePath}
                  </span>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-industrial-red">
                    {machine.section}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.03em] text-white">
                    {machine.equipmentName}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-metallic-silver">
                    {machine.purpose}
                  </p>
                </div>

                <dl className="mt-auto grid grid-cols-1 gap-2 border-t border-metallic-silver/15 pt-4 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="text-metallic-silver">Make / Model</dt>
                    <dd className="font-semibold text-white">
                      {machine.makeOrModel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-metallic-silver">Quantity</dt>
                    <dd className="font-semibold text-white">
                      {machine.quantity}
                    </dd>
                  </div>
                </dl>
              </Panel>
            ))}
          </div>
        </Container>
      </Section>

      {/* Editable Technical Specification Ledger */}
      <Section surface="elevated">
        <Container>
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-white">
              Editable Machine Specification Table
            </h2>
            <p className="mt-2 text-sm text-metallic-silver">
              Centralized in{" "}
              <code className="font-mono text-white">
                src/config/internal-pages.ts
              </code>{" "}
              for straightforward updates once verified equipment records are
              supplied.
            </p>
          </div>

          <div className="overflow-x-auto border border-metallic-silver/20 bg-midnight-navy">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Editable machine specification directory awaiting verification
              </caption>
              <thead>
                <tr className="border-b border-metallic-silver/20 text-[11px] font-semibold uppercase tracking-[0.16em] text-metallic-silver">
                  <th scope="col" className="px-5 py-4">
                    Equipment
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Make / Model
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Qty
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Capacity / Travel
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-metallic-silver/12">
                {EDITABLE_MACHINES.map((row) => (
                  <tr key={row.id}>
                    <th
                      scope="row"
                      className="px-5 py-4 font-display text-lg font-semibold uppercase tracking-[0.03em] text-white"
                    >
                      {row.equipmentName}
                    </th>
                    <td className="px-5 py-4 text-metallic-silver">
                      {row.makeOrModel}
                    </td>
                    <td className="px-5 py-4 text-metallic-silver">
                      {row.quantity}
                    </td>
                    <td className="px-5 py-4 text-metallic-silver">
                      {row.capacityOrTravel}
                    </td>
                    <td className="px-5 py-4 font-mono text-[11px] text-metallic-silver/85">
                      {row.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>
    </>
  );
}
