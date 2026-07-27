import type { ReactNode } from "react";

/**
 * Bordered video placeholder: 16:9 mint screen with a solid ink CSS
 * triangle play button, a bordered cream slate, and an ink strip
 * carrying mustard Courier text below the screen.
 */
export function VideoSlot({
  title,
  runtime,
  strip,
}: {
  title: ReactNode;
  runtime: ReactNode;
  strip: ReactNode;
}) {
  return (
    <div className="reel">
      <div className="reel-screen">
        <div className="play" aria-hidden="true"></div>
        <div className="slate">
          <b>{title}</b>
          <span className="util runtime">{runtime}</span>
        </div>
      </div>
      <div className="reel-strip util">{strip}</div>
    </div>
  );
}
