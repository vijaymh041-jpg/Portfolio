import { Award } from "lucide-react";
import { certifications } from "./data";
import Section from "./Section";

export default function Certifications() {
  return (
    <Section id="certifications" index="05" title="Certifications">
      <div className="grid gap-4 md:grid-cols-3">
        {certifications.map((item) => (
          <article key={item.name} className="reveal glass glass-hover rounded-3xl p-6">
            <Award className="size-5 text-accent-text" aria-hidden="true" />
            <h3 className="mt-4 font-semibold leading-snug">{item.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{item.issuer}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
