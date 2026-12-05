import { skills } from "@/content/site";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="divide-y divide-line">
        {skills.map((g) => (
          <div
            key={g.label}
            className="grid gap-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-[9rem_1fr] sm:gap-6"
          >
            <dt className="text-sm text-muted sm:pt-1">{g.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full bg-[#388bfd1a] px-3 py-1 text-xs font-medium text-[#58a6ff]"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
