import { SectionHeading } from "@/components/section-heading";
import { PublicationsList } from "@/components/publications";

export function PublicationsSection({ kicker }: { kicker: string }) {
  return (
    <section className="section container">
      <SectionHeading kicker={kicker} title="Patents & publications." href="/research#publications" linkLabel="Research" />
      <PublicationsList />
    </section>
  );
}
