import type { ReactNode } from "react";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="border-b border-line pb-3 text-2xl font-semibold tracking-tight">
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
