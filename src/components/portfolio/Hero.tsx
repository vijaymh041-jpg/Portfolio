import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { profile } from "./data";
import { btnPrimary, btnSecondary, externalLink } from "./ui";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const facts = [
  ["location", "Davanagere, IN"],
  ["focus", "Full-stack · Cloud"],
  ["education", "BIET · 8.47 CGPA"],
  ["open to", "Bengaluru & Chennai"],
];

export default function Hero() {
  return (
    <section id="top" className="px-5 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.35fr_0.75fr]">
        <div>
          <p className="rise flex items-center gap-2 font-mono text-xs tracking-wide text-accent-text sm:text-sm">
            <MapPin className="size-3.5" aria-hidden="true" />
            {profile.location}
            <span className="text-muted-foreground">({profile.availability})</span>
          </p>
          <h1 className="rise mt-4 text-5xl font-semibold tracking-tight text-balance sm:text-6xl" style={{ animationDelay: "70ms" }}>
            {profile.name}
          </h1>
          <p className="rise mt-4 max-w-2xl text-xl font-medium tracking-tight text-balance sm:text-2xl" style={{ animationDelay: "120ms" }}>
            {profile.headline}
          </p>
          <p className="rise mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg" style={{ animationDelay: "170ms" }}>
            {profile.tagline}
          </p>

          <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "220ms" }}>
            <a href="#projects" className={btnPrimary}>
              View Projects
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a href={profile.resume} download className={btnSecondary}>
              <Download className="size-4" aria-hidden="true" />
              Download Resume
            </a>
            <a href="#contact" className={btnSecondary}>
              Contact Me
            </a>
          </div>

          <div className="rise mt-8 flex items-center gap-3" style={{ animationDelay: "270ms" }}>
            <a
              href={profile.github}
              {...externalLink}
              aria-label="GitHub"
              className="grid size-11 place-items-center rounded-full border border-border transition hover:border-primary/60 hover:text-accent-text"
            >
              <GithubIcon />
            </a>
            <a
              href={profile.linkedin}
              {...externalLink}
              aria-label="LinkedIn"
              className="grid size-11 place-items-center rounded-full border border-border transition hover:border-primary/60 hover:text-accent-text"
            >
              <LinkedinIcon />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="grid size-11 place-items-center rounded-full border border-border transition hover:border-primary/60 hover:text-accent-text"
            >
              <Mail className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside className="rise glass rounded-3xl p-6 sm:p-7" style={{ animationDelay: "180ms" }}>
          <p className="font-mono text-xs tracking-[0.16em] text-accent-text">PROFILE</p>
          <dl className="mt-2">
            {facts.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-4 border-b border-border py-3.5 last:border-b-0">
                <dt className="font-mono text-xs text-muted-foreground">{label}</dt>
                <dd className="text-right text-sm font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
