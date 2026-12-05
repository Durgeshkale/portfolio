import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  download?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "secondary",
  external,
  download,
  className = "",
}: Props) {
  const base =
    "inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors";
  const styles =
    variant === "primary"
      ? "border-white/10 bg-btn text-white hover:bg-btn-hover"
      : "border-line bg-surface text-fg hover:border-muted/60 hover:bg-raised";

  return (
    <a
      href={href}
      className={`${base} ${styles} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: true } : {})}
    >
      {children}
    </a>
  );
}
