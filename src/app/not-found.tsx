import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function NotFound() {
  return (
    <Section surface="grey" spacing="spacious" className="flex min-h-[60svh] items-center">
      <Container size="narrow" className="text-center">
        <Badge variant="accent">Error 404</Badge>
        <h1 className="mt-5 font-display text-5xl font-bold uppercase tracking-[0.02em] text-dark-heading sm:text-6xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base text-dark-body">
          The requested page does not exist or has moved. Use the primary
          navigation or return to the ALFA Engineering home page.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/" variant="primary" size="lg">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
