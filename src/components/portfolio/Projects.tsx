import { ArrowUpRight } from "lucide-react";
import { projects } from "./data";
import { btnSecondary, externalLink } from "./ui";
import { GithubIcon } from "./BrandIcons";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" index="03" title="Projects">
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <article key={project.name} className="reveal glass glass-hover flex flex-col rounded-3xl p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
              <p className="font-mono text-xs text-muted-foreground">{project.duration}</p>
            </div>
            <p className="mt-1 text-sm text-accent-text">{project.subtitle}</p>
            <ul className="mt-5 space-y-3">
              {project.summary.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border bg-chip px-2.5 py-1 font-mono text-[11px] text-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={project.github} {...externalLink} className={btnSecondary}>
                <GithubIcon />
                GitHub
              </a>
              {project.name === "SyncMind Scheduler" &&
                (project.live ? (
                  <a href={project.live} {...externalLink} className={btnSecondary}>
                    Live Demo
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="Placeholder. Set the live URL on the SyncMind project in src/data.js."
                    className={`${btnSecondary} cursor-not-allowed opacity-70`}
                  >
                    Live Demo
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </button>
                ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
