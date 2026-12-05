import type { AppScreen as Screen } from "@/lib/apps";
import { MockScreen } from "./MockScreen";

/**
 * One screen of an app, with a caption that says whether it's a screenshot
 * from the demo account or a preview drawn with demo data.
 */
export function AppScreen({ screen, appName }: { screen: Screen; appName: string }) {
  const phone = screen.kind === "mock" && screen.mock.startsWith("phone-");
  return (
    <figure className={`shot${phone ? " shot--phone" : ""}`}>
      <div className="shot-frame">
        {screen.kind === "photo" ? (
          <img
            src={screen.src}
            width={screen.width}
            height={screen.height}
            loading="lazy"
            decoding="async"
            alt={`${appName}: ${screen.caption}`}
          />
        ) : (
          <MockScreen kind={screen.mock} />
        )}
      </div>
      <figcaption>
        <span className="util shot-tag">{screen.kind === "photo" ? "Screenshot · demo account" : "Preview screen · demo data"}</span>
        {screen.caption}
      </figcaption>
    </figure>
  );
}
