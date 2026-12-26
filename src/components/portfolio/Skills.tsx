import { skills } from "./data";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" index="04" title="Skills">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((group) => (
          <article key={group.title} className="reveal glass glass-hover rounded-3xl p-6">
            <h3 className="text-sm font-semibold tracking-wide">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-chip px-3 py-1.5 font-mono text-xs text-foreground transition hover:border-primary/50"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
