import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INFRASTRUCTURE_SLOTS } from "@/config/homepage";
import { Container } from "@/components/ui/Container";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

export function InfrastructureShowcaseSection() {
  return (
    <section
      id="infrastructure"
      className="relative border-b border-metallic-silver/15 bg-navy-elevated bg-machined-grid py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-metallic-silver">
              <span
                className="inline-block h-[2px] w-8 bg-industrial-red"
                aria-hidden="true"
              />
              <span>Infrastructure Showcase</span>
            </p>
            <h2 className="font-display text-4xl font-bold uppercase leading-[0.96] tracking-[0.02em] text-white sm:text-5xl">
              Machinery &amp; Facility Directory
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-metallic-silver sm:text-base">
              No machine brands, table sizes, or capacities are assumed. The
              placeholders below mark where verified ALFA Engineering facility
              photographs and equipment specifications will be inserted.
            </p>
          </div>

          <Link
            href="/infrastructure"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-metallic-silver"
          >
            <span>View Infrastructure Page</span>
            <ArrowRight className="h-4 w-4 text-industrial-red" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Placeholder Visuals + Structured Machine Ledger */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MediaPlaceholder
              kind="photo"
              aspect="16/9"
              label="Primary Shop Floor Photograph"
              expectedPath="/images/infrastructure/shop-floor.jpg"
              description="Explicit placeholder reserved for authentic wide-angle ALFA Engineering workshop photography."
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <MediaPlaceholder
              kind="photo"
              aspect="16/9"
              label="Machine Bay Photograph"
              expectedPath="/images/infrastructure/tool-room.jpg"
              description="Placeholder for verified CNC wire cut, jig boring, and tool room machines."
            />
            <MediaPlaceholder
              kind="video"
              aspect="16/9"
              label="Facility Walkthrough Loop"
              expectedPath="/videos/infrastructure-overview.mp4"
              description="Optional short muted shop-floor video placeholder."
            />
          </div>
        </div>

        {/* Pending Specification Ledger */}
        <div className="mt-12 overflow-x-auto border border-metallic-silver/20 bg-midnight-navy">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Infrastructure placeholder slots awaiting verified ALFA Engineering specifications
            </caption>
            <thead>
              <tr className="border-b border-metallic-silver/20 text-[11px] font-semibold uppercase tracking-[0.16em] text-metallic-silver">
                <th scope="col" className="px-6 py-4">
                  Facility Section
                </th>
                <th scope="col" className="px-6 py-4">
                  Documentation Status
                </th>
                <th scope="col" className="px-6 py-4">
                  Expected Media Asset
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-metallic-silver/12">
              {INFRASTRUCTURE_SLOTS.map((slot) => (
                <tr key={slot.id}>
                  <th
                    scope="row"
                    className="px-6 py-4 font-display text-lg font-semibold uppercase tracking-[0.04em] text-white"
                  >
                    {slot.category}
                  </th>
                  <td className="px-6 py-4 text-metallic-silver">
                    {slot.status}
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-metallic-silver/85">
                    {slot.expectedMedia}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
