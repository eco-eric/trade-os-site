import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChapterCard } from "@/components/trade/ChapterCard";
import { Ornament } from "@/components/trade/Ornament";
import { Button } from "@/components/trade/Button";
import { Band } from "@/components/trade/Band";
import { AppScreen } from "@/components/trade/AppScreen";
import { APPS, getApp } from "@/lib/apps";

export const Route = createFileRoute("/apps/$slug")({
  loader: ({ params }) => {
    const app = getApp(params.slug);
    if (!app) throw notFound();
    return { app };
  },
  head: ({ loaderData }) => {
    const app = loaderData?.app;
    if (!app) return { meta: [{ title: "The Apps — Trade OS" }] };
    const title = `${app.name} — Trade OS`;
    return {
      meta: [
        { title },
        { name: "description", content: app.short },
        { property: "og:title", content: title },
        { property: "og:description", content: app.short },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: AppPage,
});

function AppPage() {
  const { app } = Route.useLoaderData();
  const index = APPS.findIndex((a) => a.slug === app.slug);
  const prev = APPS[(index - 1 + APPS.length) % APPS.length];
  const next = APPS[(index + 1) % APPS.length];

  return (
    <main>
      <div className="wrap">
        <ChapterCard
          eyebrow={<>App {String(index + 1).padStart(2, "0")} of {String(APPS.length).padStart(2, "0")} · {app.tagline}</>}
          title={<>{app.name}</>}
          subtitle={<>{app.short}</>}
        />

        <div className="block">
          {app.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className={`shots shots--${app.screens.length}`}>
          {app.screens.map((s) => (
            <AppScreen key={s.caption} screen={s} appName={app.name} />
          ))}
        </div>

        <ChapterCard eyebrow={<>What It Does</>} title={<>The Short List</>} />
        <div className="feats">
          {app.does.map((d) => (
            <div className="feat" key={d.title}>
              <b className="display">{d.title}</b>
              <p>{d.text}</p>
            </div>
          ))}
        </div>
      </div>

      <Band variant="cream-2">
        <div className="wrap">
          <ChapterCard eyebrow={<>Same Records</>} title={<>How It Connects</>} subtitle={<>What {app.name} shares with the other apps.</>} />
          <ul className="links">
            {app.connects.map((c) => {
              const other = getApp(c.slug);
              if (!other) return null;
              return (
                <li key={c.slug}>
                  <Link to="/apps/$slug" params={{ slug: other.slug }} className="display">
                    {other.name}
                  </Link>
                  <span>{c.text}</span>
                </li>
              );
            })}
          </ul>
          <div className="center-cta">
            <Button to="/how-it-connects">Follow One Job Through All Eight</Button>
          </div>
        </div>
      </Band>

      <div className="wrap">
        <nav className="app-pager util" aria-label="More apps">
          <Link to="/apps/$slug" params={{ slug: prev.slug }}>← {prev.name}</Link>
          <Link to="/apps">All Apps</Link>
          <Link to="/apps/$slug" params={{ slug: next.slug }}>{next.name} →</Link>
        </nav>
        <div className="center-cta">
          <Button to="/apply" variant="coral">Request An Invite</Button>
          <span className="btn-note">Trade OS is in beta testing. Screens may change before launch.</span>
        </div>
        <Ornament />
      </div>
    </main>
  );
}
