import { Link } from "@tanstack/react-router";
import type { ComponentProps, ReactNode } from "react";

type Variant = "teal-deep" | "coral";

function classFor(variant: Variant) {
  return variant === "coral" ? "btn btn--coral" : "btn";
}

type ButtonAsLink = {
  to: ComponentProps<typeof Link>["to"];
  variant?: Variant;
  children: ReactNode;
};

type ButtonAsButton = {
  to?: undefined;
  variant?: Variant;
  children: ReactNode;
} & Omit<ComponentProps<"button">, "className" | "children">;

/**
 * Jost 700 uppercase 14.5px, teal-deep field, cream text, 3px ink rule.
 * Hover flips instantly to ink + mustard. No transition.
 */
export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "teal-deep", children } = props;

  if (props.to !== undefined) {
    return (
      <Link className={classFor(variant)} to={props.to}>
        {children}
      </Link>
    );
  }

  const { to: _to, variant: _variant, children: _children, ...rest } = props as ButtonAsButton;
  return (
    <button {...rest} type={rest.type ?? "button"} className={classFor(variant)}>
      {children}
    </button>
  );
}
