import { GraduationCap } from "lucide-react";
import { about, education } from "./data";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" index="01" title="About">
      <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <p className="reveal max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">{about}</p>
        <article className="reveal glass glass-hover rounded-3xl p-6">
          <div className="flex items-center gap-2 text-accent-text">
            <GraduationCap className="size-5" aria-hidden="true" />
            <h3 className="text-sm font-semibold tracking-wide text-foreground">Education</h3>
          </div>
          <p className="mt-4 font-medium leading-snug">{education.degree}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{education.institution}</p>
          <p className="mt-4 font-mono text-xs text-muted-foreground">{education.duration}</p>
          <p className="mt-3 text-sm">
            CGPA <span className="font-semibold text-accent-text">{education.cgpa}</span>
          </p>
        </article>
      </div>
    </Section>
  );
}
