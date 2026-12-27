import { createFileRoute, Link } from "@tanstack/react-router";
import { ChapterCard } from "@/components/trade/ChapterCard";
import { Ornament } from "@/components/trade/Ornament";
import { Button } from "@/components/trade/Button";
import { Band } from "@/components/trade/Band";
import { APPS, JOB_FLOW, getApp } from "@/lib/apps";

const TITLE = "How The Apps Connect — Trade OS";
const DESCRIPTION =
  "One customer record at the center, seven apps around it, and an assistant that can run all of them. Follow one job from first call to paid invoice.";

export const Route = createFileRoute("/how-it-connects")({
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
  component: HowItConnects,
});

const SPOKES = ["rhoeflow", "workedge-pro", "ottopay", "messaging", "email", "phone"];

function HowItConnects() {
  const crm = getApp("crm")!;
  const bach = getApp("bach")!;
  return (
    <main>
      <div className="wrap">
        <ChapterCard
          eyebrow={<>How It Connects</>}
          title={<>One Record In The Middle</>}
          subtitle={<>The CRM holds the customer and the job. Every other app reads from it and writes back to it, and Bach can run all of them.</>}
        />

        <div className="hub">
          <Link className="hub-bach" to="/apps/$slug" params={{ slug: bach.slug }}>
            <span className="util">Talks to every app</span>
            <b className="display">{bach.name}</b>
          </Link>
          <Link className="hub-core" to="/apps/$slug" params={{ slug: crm.slug }}>
            <span className="util">The shared customer &amp; job record</span>
            <b className="display">{crm.name}</b>
          </Link>
          <div className="hub-spokes">
            {SPOKES.map((slug) => {
              const app = getApp(slug)!;
              return (
                <Link className="hub-spoke" key={slug} to="/apps/$slug" params={{ slug }}>
                  <b className="display">{app.name}</b>
                  <span>{app.connects.find((c) => c.slug === "crm")?.text}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <Band variant="cream-2">
        <div className="wrap">
          <ChapterCard eyebrow={<>One Job, Start To Finish</>} title={<>Follow The Whitaker Job</>} subtitle={<>A demo job for a 1963 ranch house, from the first call to the paid invoice.</>} />
          <ol className="flow">
            {JOB_FLOW.map((s, i) => {
              const app = getApp(s.slug)!;
              return (
                <li key={s.step}>
                  <span className="util flow-no">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <b className="display">{s.step}</b>
                    <p>{s.text}</p>
                    <Link className="util flow-app" to="/apps/$slug" params={{ slug: app.slug }}>
                      {app.name}
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="pull">Nobody retypes the job.<br />Each app picks it up where the last one left it.</div>
        </div>
      </Band>

      <div className="wrap">
        <ChapterCard eyebrow={<>And Through All Of It</>} title={<>Ask Bach</>} subtitle={<>At any step, you can ask Bach where the job stands or tell it what to do next. It asks before anything goes to a customer.</>} />
        <div className="apps">
          {APPS.map((app, i) => (
            <Link className="app-card app-card--link" key={app.slug} to="/apps/$slug" params={{ slug: app.slug }}>
              <span className="util app-no">{String(i + 1).padStart(2, "0")}</span>
              <b className="display">{app.name}</b>
              <p>{app.short}</p>
            </Link>
          ))}
        </div>
        <div className="center-cta">
          <Button to="/apply" variant="coral">Request An Invite</Button>
          <span className="btn-note">Trade OS is in beta testing. Screens may change before launch.</span>
        </div>
        <Ornament />
      </div>
    </main>
  );
}
