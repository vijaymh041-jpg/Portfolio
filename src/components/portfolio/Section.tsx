import type { ReactNode } from "react";

type SectionProps = { id: string; index: string; title: string; children: ReactNode };

export default function Section({ id, index, title, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="reveal mb-10 sm:mb-12">
          <p className="font-mono text-xs tracking-[0.18em] text-accent-text">{index}</p>
          <h2 id={`${id}-title`} className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}
