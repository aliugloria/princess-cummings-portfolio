import type { ReactNode } from "react";

export function BrandChip({
  children,
  mark,
  kind,
  href,
}: {
  children: ReactNode;
  mark: ReactNode;
  kind: string;
  href?: string;
}) {
  const Element = href ? "a" : "span";

  return (
    <Element
      className="brand-chip"
      href={href}
      target={href ? "_blank" : undefined}
      rel={href ? "noreferrer" : undefined}
    >
      <span className={`brand-mark brand-${kind}`} aria-hidden="true">
        {mark}
      </span>
      <span className="brand-chip-label">{children}</span>
    </Element>
  );
}
