/** Coral divider: squiggle, dot, dash, dot, squiggle. 132px wide. */
export function Ornament() {
  return (
    <svg className="orn" viewBox="0 0 132 20" aria-hidden="true">
      <path d="M8 10 Q16 2 24 10 T40 10" />
      <circle cx="52" cy="10" r="3" />
      <line x1="62" y1="10" x2="70" y2="10" />
      <circle cx="80" cy="10" r="3" />
      <path d="M92 10 Q100 2 108 10 T124 10" />
    </svg>
  );
}
