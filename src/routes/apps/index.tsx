import { createFileRoute, Link } from "@tanstack/react-router";
import { ChapterCard } from "@/components/trade/ChapterCard";
import { Ornament } from "@/components/trade/Ornament";
import { Button } from "@/components/trade/Button";
import { APPS } from "@/lib/apps";

const TITLE = "The Apps — Trade OS";
const DESCRIPTION =
  "Eight apps that run off the same customer and job records: CRM, Bach the AI assistant, WorkEdge Pro, OttoPay, RhoeFlow, Messaging, Email, and the phone app.";

export const Route = createFileRoute("/apps/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AppsIndex,
});

function AppsIndex() {
  return (
    <main>
      <div className="wrap">
        <ChapterCard
          eyebrow={<>In Beta Testing Now</>}
          title={<>Eight Apps, One System</>}
          subtitle={<>Every app runs off the same customer and job records. Pick one to see what it does and how it connects.</>}
        />

        <div className="apps">
          {APPS.map((app, i) => (
            <Link className="app-card app-card--link" key={app.slug} to="/apps/$slug" params={{ slug: app.slug }}>
              <span className="util app-no">{String(i + 1).padStart(2, "0")} · {app.tagline}</span>
              <b className="display">{app.name}</b>
              <p>{app.short}</p>
              <span className="util app-more">See the app</span>
            </Link>
          ))}
        </div>

        <div className="pull">The CRM holds the customer and the job.<br />Every other app reads from it and writes back to it.</div>

        <div className="center-cta">
          <Button to="/how-it-connects">See How They Connect</Button>
        </div>

        <Ornament />
      </div>
    </main>
  );
}
