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
      className="relative border-b border-border-neutral bg-off-white py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Infrastructure"
          title="Machinery and facility directory"
          description="No machine brands, table sizes, or capacities are assumed. These slots reserve space for verified ALFA Engineering shop-floor photos and equipment records."
          tone="light"
          action={
            <Link
              href="/infrastructure"
              className="inline-flex items-center gap-2 rounded-full border border-carbon-black/25 bg-pure-white px-5 py-2.5 text-sm font-semibold text-carbon-black transition-colors hover:border-carbon-black hover:bg-carbon-black hover:text-pure-white"
            >
              <span>View infrastructure</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <ScrollReveal>
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <MediaPlaceholder
                tone="light"
                kind="photo"
                aspect="16/9"
                label="Primary shop floor photograph"
                expectedPath="/images/infrastructure/shop-floor.jpg"
                description="Reserved for authentic wide-angle ALFA Engineering workshop photography."
              />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <MediaPlaceholder
                tone="light"
                kind="photo"
                aspect="16/9"
                label="Machine bay photograph"
                expectedPath="/images/infrastructure/tool-room.jpg"
                description="Reserved for verified CNC wire cut, jig boring, and tool room machines."
              />
              <MediaPlaceholder
                tone="light"
                kind="video"
                aspect="16/9"
                label="Facility walkthrough loop"
                expectedPath="/videos/infrastructure-overview.mp4"
                description="Optional short muted shop-floor video placeholder."
              />
            </div>
          </div>

          <div className="mt-10 overflow-x-auto rounded-[16px] border border-border-neutral bg-pure-white shadow-[0_6px_20px_rgba(21,23,25,0.04)]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Infrastructure placeholder slots awaiting verified ALFA Engineering specifications
              </caption>
              <thead>
                <tr className="border-b border-border-neutral bg-steel-grey text-xs font-semibold text-primary-text">
                  <th scope="col" className="px-6 py-4">
                    Facility section
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Documentation status
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Expected media asset
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-neutral">
                {INFRASTRUCTURE_SLOTS.map((slot) => (
                  <tr key={slot.id}>
                    <th
                      scope="row"
                      className="px-6 py-4 font-display text-base font-semibold text-primary-text"
                    >
                      {slot.category}
                    </th>
                    <td className="px-6 py-4 text-secondary-text">
                      {slot.status}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-secondary-text">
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
