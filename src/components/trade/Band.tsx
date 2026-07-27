import type { ReactNode } from "react";

type BandVariant = "teal" | "mint" | "cream-2";

const CLASS: Record<BandVariant, string> = {
  teal: "band band--teal",
  mint: "band band--mint",
  "cream-2": "band band--cream",
};

/** Full-bleed section with 3px ink rules top and bottom. */
export function Band({
  variant,
  children,
}: {
  variant: BandVariant;
  children: ReactNode;
}) {
  return <section className={CLASS[variant]}>{children}</section>;
}
