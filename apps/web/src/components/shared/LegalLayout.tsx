type Section = { heading: string; body: string[] };

type Props = {
  eyebrow: string;
  title: string;
  updatedAt: string;
  sections: Section[];
};

export function LegalLayout({ eyebrow, title, updatedAt, sections }: Props) {
  return (
    <article className="container-tight pt-32 pb-28 md:pt-44 md:pb-40">
      <span className="eyebrow mb-6 block">
        <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
        {eyebrow}
      </span>
      <h1 className="font-serif text-display text-ink-paper text-balance">{title}</h1>
      <p className="mt-4 text-[14px] text-ink-dim">
        Last updated: <time>{updatedAt}</time>
      </p>

      <div className="mt-16 flex max-w-3xl flex-col gap-12">
        {sections.map((s) => (
          <section key={s.heading} className="flex flex-col gap-4">
            <h2 className="font-serif text-h3 text-ink-paper">{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i} className="text-[17px] leading-relaxed text-ink-muted text-pretty">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
