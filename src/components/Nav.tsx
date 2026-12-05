import { site } from "@/content/site";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-medium">
          <span className="grid h-7 w-7 place-items-center rounded-md border border-line bg-surface font-mono text-xs font-bold text-good">
            DK
          </span>
          <span className="hidden sm:inline">{site.name}</span>
        </a>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg md:inline"
            >
              {l.label}
            </a>
          ))}
          <a
            href={site.resume}
            className="ml-1 rounded-md border border-line bg-surface px-3 py-1.5 text-sm font-medium transition-colors hover:border-muted/60 hover:bg-raised"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
