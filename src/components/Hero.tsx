import { site } from "@/content/site";
import { Button } from "./Button";
import { DownloadIcon, GithubIcon, LinkedinIcon } from "./Icons";

const TYPE_MS = 45;

function Console() {
  let t = 500;
  const rows = site.repl.map((r) => {
    const n = r.cmd.length;
    const start = t;
    const outAt = start + n * TYPE_MS + 250;
    t = outAt + 500;
    const [obj, ...rest] = r.cmd.split(".");
    return { ...r, n, start, outAt, obj, attr: rest.join(".") };
  });

  return (
    <div className="rounded-xl border border-line bg-surface shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="ml-3 font-mono text-xs text-muted">python</span>
      </div>
      <div className="px-4 py-5 font-mono text-[13px] leading-7 sm:text-sm">
        {rows.map((r) => (
          <div key={r.cmd}>
            <div>
              <span
                className="reveal select-none text-muted"
                style={{ "--d": `${r.start}ms` } as React.CSSProperties}
              >
                {">>> "}
              </span>
              <span
                className="cmd"
                style={{ "--n": r.n, "--d": `${r.start}ms` } as React.CSSProperties}
              >
                <span className="text-[#79c0ff]">{r.obj}</span>
                <span>.{r.attr}</span>
              </span>
            </div>
            <div
              className="reveal text-[#a5d6ff]"
              style={{ "--d": `${r.outAt}ms` } as React.CSSProperties}
            >
              {r.out}
            </div>
          </div>
        ))}
        <div>
          <span
            className="reveal select-none text-muted"
            style={{ "--d": `${t}ms` } as React.CSSProperties}
          >
            {">>> "}
          </span>
          <span className="cursor" style={{ "--d": `${t}ms` } as React.CSSProperties} />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 60% at 80% 0%, rgba(68,147,248,0.13), transparent 70%)",
        }}
      />
      <div className="relative mx-auto grid max-w-5xl items-center gap-12 px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div>
          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            {site.name}
          </h1>
          <p className="mt-5 text-xl text-fg/90 sm:text-2xl">{site.tagline}</p>
          <p className="mt-5 max-w-[52ch] leading-relaxed text-muted">{site.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={site.resume} variant="primary" download>
              <DownloadIcon /> Download resume
            </Button>
            <Button href={site.github} external>
              <GithubIcon /> GitHub
            </Button>
            <Button href={site.linkedin} external>
              <LinkedinIcon /> LinkedIn
            </Button>
          </div>
        </div>
        <Console />
      </div>
    </section>
  );
}
