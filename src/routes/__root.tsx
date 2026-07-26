import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

const CHAPTERS = [
  { to: "/", label: "Home" },
  { to: "/proof", label: "The Proof" },
  { to: "/included", label: "What's Included" },
  { to: "/who", label: "Who It's For" },
  { to: "/apply", label: "Apply" },
] as const;

function Plate() {
  return (
    <header className="plate">
      <div className="plate-inner">
        <Link className="display wordmark" to="/">
          TRADE<em>&nbsp;·&nbsp;</em>OS
        </Link>
        <nav className="chapters util" aria-label="Sections">
          {CHAPTERS.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              activeOptions={{ exact: c.to === "/" }}
              activeProps={{ "aria-current": "page" }}
            >
              {c.label}
              <span className="mark">✦</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Colophon() {
  return (
    <footer>
      <p className="display fm">TRADE&nbsp;·&nbsp;OS</p>
      <p className="util">For mini split &amp; variable-speed contractors</p>
      <p className="util">Proven at Truficient · Dallas–Fort Worth · Tenant No. 1</p>
    </footer>
  );
}

function NotFoundComponent() {
  return (
    <main>
      <div className="wrap">
        <div className="card">
          <span className="util no">Missing Reel</span>
          <h2 className="display">Page Not Found</h2>
          <p className="sub">That chapter isn't in this print.</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <Link className="btn" to="/">
            Back To The Front
          </Link>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main>
      <div className="wrap">
        <div className="card">
          <span className="util no">Projector Jam</span>
          <h2 className="display">This Page Didn't Load</h2>
          <p className="sub">Something went wrong on our end.</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <button
            type="button"
            className="btn btn--coral"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Trade OS — For Mini Split & Variable-Speed Contractors" },
      {
        name: "description",
        content:
          "One system for your website, search rankings, CRM, jobs, and follow-up. Built by a contractor who runs his own company on it. Limited markets.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Jost:wght@700&family=Courier+Prime:wght@700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Plate />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Colophon />
    </QueryClientProvider>
  );
}
