import { projects, type Project } from "@/content/site";
import { Section } from "./Section";
import { BookIcon, CodeIcon, ExternalIcon } from "./Icons";

function Card({ p }: { p: Project }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-muted/50">
      <header className="flex items-start justify-between gap-3">
        <h3 className="flex items-center gap-2 font-semibold text-accent">
          <BookIcon className="h-4 w-4 shrink-0 text-muted" />
          {p.name}
        </h3>
        {p.status && (
          <span className="shrink-0 rounded-full border border-good/40 px-2 py-0.5 text-xs text-good">
            {p.status}
          </span>
        )}
      </header>

      <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>

      {p.highlight && (
        <p className="mt-3 flex items-start gap-2 text-sm text-fg">
          <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-good" />
          {p.highlight}
        </p>
      )}

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <li
            key={s}
            className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted"
          >
            {s}
          </li>
        ))}
      </ul>

      <footer className="mt-auto flex items-center justify-between gap-3 pt-5 text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full"
            style={{ background: p.lang.color }}
          />
          {p.lang.name}
        </span>
        <span className="flex items-center gap-4">
          {p.links?.code && (
            <a
              href={p.links.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-fg transition-colors hover:text-accent"
            >
              <CodeIcon className="h-3.5 w-3.5" /> Code
            </a>
          )}
          {p.links?.demo && (
            <a
              href={p.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-fg transition-colors hover:text-accent"
            >
              Live demo <ExternalIcon />
            </a>
          )}
        </span>
      </footer>
    </article>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((p) => (
          <Card key={p.name} p={p} />
        ))}
      </div>
      {more.length > 0 && (
        <>
          <h3 className="mb-4 mt-10 text-sm font-medium text-muted">More projects</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {more.map((p) => (
              <Card key={p.name} p={p} />
            ))}
          </div>
        </>
      )}
    </Section>
  );
}
