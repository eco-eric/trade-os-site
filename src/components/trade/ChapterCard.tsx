import type { ReactNode } from "react";

/**
 * Centered chapter card: 3px ink rule, cream field, coral ✦ in the
 * top-left and top-right corners (drawn by the .card ::before/::after rules).
 */
export function ChapterCard({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
}) {
  return (
    <div className="card">
      <span className="util no">{eyebrow}</span>
      <h2 className="display">{title}</h2>
      {subtitle ? <p className="sub">{subtitle}</p> : null}
    </div>
  );
}
