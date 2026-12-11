/** Trade OS "Solid T" mark (A2): copper tile, bus-bar T, four breakers. */
export function Mark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="11" fill="#D9822B" />
      <path d="M11 10h26v7H27.5v22h-7V17H11z" fill="#0E1012" />
      <g fill="#0E1012">
        <rect x="11" y="21" width="6.5" height="4.5" rx="1" />
        <rect x="11" y="29" width="6.5" height="4.5" rx="1" />
        <rect x="30.5" y="21" width="6.5" height="4.5" rx="1" />
        <rect x="30.5" y="29" width="6.5" height="4.5" rx="1" />
      </g>
    </svg>
  );
}
