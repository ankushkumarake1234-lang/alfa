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

      <Section surface="white" bordered>
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-dark-heading sm:text-4xl">
                Manufacturing Facility Overview
              </h2>
              <p className="text-base leading-relaxed text-dark-body">
                Located at {COMPANY.address.full}, the workshop supports core
                tooling and machining workflows including press tools, plastic
                moulds, jigs &amp; fixtures, standard die sets, mould bases,
                precision tool room work, jig boring, and CNC wire cut jobs.
              </p>
              <p className="text-sm leading-relaxed text-dark-body">
                Specific floor area measurements, overhead crane capacities, and
                machine specifications are intentionally left unstated until
                verified records are provided by {COMPANY.name}.
              </p>
              <div className="pt-2">
                <Button href="/contact" variant="primary" size="md">
                  Request Facility Details
                </Button>
              </div>
            </div>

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

      <Section surface="steel" bordered>
        <Container>
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-light-body">
              <span
                className="inline-block h-[2px] w-8 bg-engineering-red"
                aria-hidden="true"
              />
              <span>Equipment Sections</span>
            </p>
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-pure-white sm:text-4xl">
              Machinery Gallery &amp; Descriptions
            </h2>
            <p className="mt-3 text-sm text-light-body">
              Images below are representative visuals illustrating each process
              section — replace with actual machine photos when available.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDITABLE_MACHINES.map((machine) => (
              <Panel
                key={machine.id}
                tone="dark"
                className="flex flex-col gap-5 bg-industrial-navy"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-midnight-black">
                  {machine.image ? (
                    <Image
                      src={machine.image}
                      alt={`Representative visual for ${machine.equipmentName}`}
                      fill
                      sizes="(min-width: 768px) 46vw, 100vw"
                      className="object-cover"
                    />
                  ) : null}
                  <span className="absolute bottom-3 left-3 rounded-[2px] bg-midnight-black/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-light-body">
                    Representative · Replace with {machine.expectedImagePath}
                  </span>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-red-on-dark">
                    {machine.section}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.025em] text-pure-white">
                    {machine.equipmentName}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-light-body">
                    {machine.purpose}
                  </p>
                </div>

                <dl className="mt-auto grid grid-cols-1 gap-2 border-t border-pure-white/15 pt-4 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="text-light-body">Make / Model</dt>
                    <dd className="font-semibold text-pure-white">
                      {machine.makeOrModel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-light-body">Quantity</dt>
                    <dd className="font-semibold text-pure-white">
                      {machine.quantity}
                    </dd>
                  </div>
                </dl>
              </Panel>
            ))}
          </div>
        </Container>
      </Section>

      <Section surface="grey">
        <Container>
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-dark-heading">
              Editable Machine Specification Table
            </h2>
            <p className="mt-2 text-sm text-dark-body">
              Centralized in{" "}
              <code className="font-mono text-dark-heading">
                src/config/internal-pages.ts
              </code>{" "}
              for straightforward updates once verified equipment records are
              supplied.
            </p>
          </div>

          <div className="overflow-x-auto rounded-[4px] border border-border-light bg-pure-white shadow-[0_6px_18px_rgba(16,38,61,0.05)]">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Editable machine specification directory awaiting verification
              </caption>
              <thead>
                <tr className="border-b border-border-light bg-industrial-navy text-[11px] font-semibold uppercase tracking-[0.15em] text-pure-white">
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
              <tbody className="divide-y divide-border-light">
                {EDITABLE_MACHINES.map((row) => (
                  <tr key={row.id}>
                    <th
                      scope="row"
                      className="px-5 py-4 font-display text-lg font-bold uppercase tracking-[0.025em] text-dark-heading"
                    >
                      {row.equipmentName}
                    </th>
                    <td className="px-5 py-4 text-dark-body">
                      {row.makeOrModel}
                    </td>
                    <td className="px-5 py-4 text-dark-body">{row.quantity}</td>
                    <td className="px-5 py-4 text-dark-body">
                      {row.capacityOrTravel}
                    </td>
                    <td className="px-5 py-4 font-mono text-[11px] text-dark-body">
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
