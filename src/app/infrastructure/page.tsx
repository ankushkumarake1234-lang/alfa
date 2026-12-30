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
        title="Infrastructure and machinery"
        description="Structured equipment directory and facility layout awaiting verified machine brands, table sizes, quantities, and original shop-floor photographs."
      />

      <Section surface="off-white" bordered>
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h2 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-primary-text">
                Manufacturing facility overview
              </h2>
              <p className="max-w-prose text-base leading-relaxed text-secondary-text">
                Located at {COMPANY.address.full}, the workshop supports core
                tooling and machining workflows including press tools, plastic
                moulds, jigs &amp; fixtures, standard die sets, mould bases,
                precision tool room work, jig boring, and CNC wire cut jobs.
              </p>
              <p className="max-w-prose text-sm leading-relaxed text-secondary-text">
                Specific floor area measurements, overhead crane capacities, and
                machine specifications are intentionally left unstated until
                verified records are provided by {COMPANY.name}.
              </p>
              <div className="pt-2">
                <Button href="/contact" variant="primary" size="md">
                  Request facility details
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaPlaceholder
                kind="photo"
                aspect="16/9"
                label="Verified shop floor photograph"
                expectedPath="/images/infrastructure/shop-floor.jpg"
                description="Primary placeholder reserved for an original wide-angle ALFA Engineering workshop photo."
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="charcoal" bordered>
        <Container>
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-industrial-yellow">
              <span
                className="inline-block h-2 w-2 rounded-full bg-industrial-yellow"
                aria-hidden="true"
              />
              <span>Equipment Sections</span>
            </p>
            <h2 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-pure-white">
              Machinery gallery and descriptions
            </h2>
            <p className="mt-3 text-sm text-light-text">
              Images below are representative visuals illustrating each process
              section — replace with actual machine photos when available.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDITABLE_MACHINES.map((machine) => (
              <Panel
                key={machine.id}
                tone="dark"
                className="flex flex-col gap-5 rounded-[20px]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-carbon-black">
                  {machine.image ? (
                    <Image
                      src={machine.image}
                      alt={`Representative visual for ${machine.equipmentName}`}
                      fill
                      sizes="(min-width: 768px) 46vw, 100vw"
                      className="object-cover"
                    />
                  ) : null}
                  <span className="absolute bottom-3 left-3 rounded-full bg-carbon-black/85 px-3 py-1 text-[11px] text-light-text">
                    Representative · replace with actual photo
                  </span>
                </div>

                <div>
                  <p className="text-xs font-semibold text-industrial-yellow">
                    {machine.section}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-pure-white">
                    {machine.equipmentName}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-light-text">
                    {machine.purpose}
                  </p>
                </div>

                <dl className="mt-auto grid grid-cols-1 gap-2 border-t border-pure-white/12 pt-4 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="text-light-text">Make / Model</dt>
                    <dd className="font-semibold text-pure-white">
                      {machine.makeOrModel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-light-text">Quantity</dt>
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
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-primary-text sm:text-3xl">
              Editable machine specification table
            </h2>
            <p className="mt-2 text-sm text-secondary-text">
              Centralized in{" "}
              <code className="font-mono text-primary-text">
                src/config/internal-pages.ts
              </code>{" "}
              for straightforward updates once verified equipment records are
              supplied.
            </p>
          </div>

          <div className="overflow-x-auto rounded-[16px] border border-border-neutral bg-pure-white shadow-[0_6px_20px_rgba(21,23,25,0.04)]">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Editable machine specification directory awaiting verification
              </caption>
              <thead>
                <tr className="border-b border-border-neutral bg-carbon-black text-xs font-semibold text-pure-white">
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
              <tbody className="divide-y divide-border-neutral">
                {EDITABLE_MACHINES.map((row) => (
                  <tr key={row.id}>
                    <th
                      scope="row"
                      className="px-5 py-4 font-display text-base font-semibold text-primary-text"
                    >
                      {row.equipmentName}
                    </th>
                    <td className="px-5 py-4 text-secondary-text">
                      {row.makeOrModel}
                    </td>
                    <td className="px-5 py-4 text-secondary-text">
                      {row.quantity}
                    </td>
                    <td className="px-5 py-4 text-secondary-text">
                      {row.capacityOrTravel}
                    </td>
                    <td className="px-5 py-4 text-xs text-secondary-text">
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
