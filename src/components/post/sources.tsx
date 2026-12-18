export type Source = { name: string; href: string };

/** A small number in the text that leads to the source itself. */
export function Ref({ n, source }: { n: number; source: Source }) {
  return (
    <a
      className="ref"
      href={source.href}
      title={source.name}
      aria-label={`Source ${n}: ${source.name}`}
    >
      {n}
    </a>
  );
}

export function Sources({ items }: { items: Source[] }) {
  return (
    <section className="sources" aria-labelledby="sources">
      <h2 id="sources">Sources</h2>
      <p>Checked on 18 December 2026. This article is not legal advice.</p>
      <ol>
        {items.map((s) => (
          <li key={s.href}>
            <a href={s.href}>{s.name}</a>
          </li>
        ))}
      </ol>
    </section>
  );
}
