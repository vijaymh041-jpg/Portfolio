import { experience } from "./data";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" index="02" title="Experience">
      <div className="relative space-y-10">
        <div className="absolute top-2 bottom-2 left-[5px] w-px bg-border" aria-hidden="true" />
        {experience.map((job) => (
          <article key={job.company} className="reveal relative pl-10">
            <span className="absolute top-1.5 left-[5px] size-2.5 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background" />
            <div className="glass glass-hover rounded-3xl p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">{job.role}</h3>
                  <p className="mt-1 text-accent-text">{job.company}</p>
                </div>
                <p className="font-mono text-xs text-muted-foreground">
                  {job.location} · {job.duration}
                </p>
              </div>
              <ul className="mt-5 space-y-4">
                {job.points.map((point) => (
                  <li key={point.label} className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    <span className="font-medium text-foreground">{point.label}: </span>
                    {point.text}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
