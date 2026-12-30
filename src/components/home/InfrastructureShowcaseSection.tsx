import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INFRASTRUCTURE_SLOTS } from "@/config/homepage";
import { Container } from "@/components/ui/Container";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function InfrastructureShowcaseSection() {
  return (
    <section
      id="infrastructure"
      className="relative border-b border-pure-white/10 bg-deep-steel bg-machined-grid py-20 text-light-body sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Infrastructure"
          title="Machinery & Facility Directory"
          description="No machine brands, table sizes, or capacities are assumed. These slots mark where verified ALFA Engineering shop-floor photos and equipment records will appear."
          tone="dark"
          action={
            <Link
              href="/infrastructure"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-pure-white transition-colors hover:text-light-body"
            >
              <span>View Infrastructure</span>
              <ArrowRight className="h-4 w-4 text-engineering-red" aria-hidden="true" />
            </Link>
          }
        />

        <ScrollReveal>
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <MediaPlaceholder
                tone="dark"
                kind="photo"
                aspect="16/9"
                label="Primary Shop Floor Photograph"
                expectedPath="/images/infrastructure/shop-floor.jpg"
                description="Placeholder reserved for authentic wide-angle ALFA Engineering workshop photography."
              />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <MediaPlaceholder
                tone="dark"
                kind="photo"
                aspect="16/9"
                label="Machine Bay Photograph"
                expectedPath="/images/infrastructure/tool-room.jpg"
                description="Placeholder for verified CNC wire cut, jig boring, and tool room machines."
              />
              <MediaPlaceholder
                tone="dark"
                kind="video"
                aspect="16/9"
                label="Facility Walkthrough Loop"
                expectedPath="/videos/infrastructure-overview.mp4"
                description="Optional short muted shop-floor video placeholder."
              />
            </div>
          </div>

          <div className="mt-10 overflow-x-auto rounded-[4px] border border-pure-white/15 bg-industrial-navy">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Infrastructure placeholder slots awaiting verified ALFA Engineering specifications
              </caption>
              <thead>
                <tr className="border-b border-pure-white/15 text-[11px] font-semibold uppercase tracking-[0.15em] text-light-body">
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
              <tbody className="divide-y divide-pure-white/10">
                {INFRASTRUCTURE_SLOTS.map((slot) => (
                  <tr key={slot.id}>
                    <th
                      scope="row"
                      className="px-6 py-4 font-display text-lg font-semibold uppercase tracking-[0.03em] text-pure-white"
                    >
                      {slot.category}
                    </th>
                    <td className="px-6 py-4 text-light-body">{slot.status}</td>
                    <td className="px-6 py-4 font-mono text-xs text-light-body">
                      {slot.expectedMedia}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
