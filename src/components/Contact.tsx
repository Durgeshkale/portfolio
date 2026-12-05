import { site } from "@/content/site";
import { Button } from "./Button";
import { CodeIcon, GithubIcon, LinkedinIcon, MailIcon } from "./Icons";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 py-14 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="rounded-xl border border-line bg-surface px-6 py-10 sm:px-10 sm:py-14">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {site.contact.heading}
          </h2>
          <p className="mt-4 max-w-[52ch] leading-relaxed text-muted">{site.contact.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`mailto:${site.email}`} variant="primary">
              <MailIcon /> {site.email}
            </Button>
            <Button href={site.linkedin} external>
              <LinkedinIcon /> LinkedIn
            </Button>
            <Button href={site.github} external>
              <GithubIcon /> GitHub
            </Button>
            <Button href={site.leetcode} external>
              <CodeIcon /> LeetCode
            </Button>
          </div>
        </div>
        <p className="mt-10 text-center text-xs text-muted">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </section>
  );
}
