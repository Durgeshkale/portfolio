import { education, experience, hackathons, leetcode } from "@/content/site";
import { site } from "@/content/site";
import { Section } from "./Section";
import { ExternalIcon } from "./Icons";

export function Experience() {
  return (
    <Section id="experience" title="Experience and highlights">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="mb-5 text-sm font-medium text-muted">Experience</h3>
          <ol className="space-y-7 border-l border-line pl-6">
            {experience.map((e) => (
              <li key={e.role} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-[7px] h-2.5 w-2.5 rounded-full border border-muted bg-canvas"
                />
                <p className="font-medium">{e.role}</p>
                <p className="text-sm text-muted">
                  {e.org} · {e.period}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-fg/90">{e.text}</p>
              </li>
            ))}
          </ol>

          <h3 className="mb-4 mt-10 text-sm font-medium text-muted">Education</h3>
          <ul className="space-y-5">
            {education.map((e) => (
              <li key={e.degree}>
                <p className="font-medium">{e.degree}</p>
                <p className="text-sm text-muted">
                  {e.school} · {e.period}
                </p>
                <p className="mt-0.5 text-sm font-medium text-good">{e.score}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-medium text-muted">Hackathons</h3>
          <ul className="divide-y divide-line border-y border-line">
            {hackathons.map((h) => (
              <li
                key={h.event}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <span className="text-sm">{h.event}</span>
                <span className="shrink-0 text-sm font-medium text-good">{h.result}</span>
              </li>
            ))}
          </ul>
          <a
            href={site.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            LeetCode: {leetcode.text} <ExternalIcon />
          </a>
        </div>
      </div>
    </Section>
  );
}
