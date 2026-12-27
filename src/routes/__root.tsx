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
import { Mark } from "@/components/trade/Mark";

const NAV = [
  { href: "/#how", label: "How it works" },
  { href: "/#apps", label: "Apps" },
  { href: "/#bach", label: "Bach" },
  { href: "/#hvac", label: "For HVAC" },
] as const;

function BetaStrip() {
  return (
    <div className="beta-strip mono" role="status">
      Private beta &middot; Not accepting new signups &middot;{" "}
      <Link to="/apply">Join the waitlist</Link>
    </div>
  );
}

function Nav() {
  return (
    <div className="wrap">
      <nav className="nav" aria-label="Main">
        <Link to="/" className="logo" aria-label="Trade OS home">
          <Mark />
          <span>
            Trade <b>OS</b>
          </span>
        </Link>
        <ul>
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href}>{n.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-cta">
          <a className="btn btn-g" href="https://app.trade-os.pro">
            Sign in
          </a>
          <Link className="btn btn-p" to="/apply">
            Join the waitlist
          </Link>
        </div>
      </nav>
    </div>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <span>
          &copy; {new Date().getFullYear()} Trade OS &middot; Built in Dallas&ndash;Fort Worth
        </span>
        <span className="foot-links">
          <a href="/#how">How it works</a>
          <a href="/#apps">Apps</a>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/apply">Waitlist</Link>
          <a href="https://app.trade-os.pro">Sign in</a>
        </span>
      </div>
    </footer>
  );
}

function NotFoundComponent() {
  return (
    <main className="wrap notfound">
      <span className="mono kick">404 &middot; Open circuit</span>
      <h1>Page not found</h1>
      <p>That page isn&rsquo;t wired up.</p>
      <Link className="btn btn-p" to="/">
        Back to the home page
      </Link>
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
    <main className="wrap notfound">
      <span className="mono kick">Tripped breaker</span>
      <h1>This page didn&rsquo;t load</h1>
      <p>Something went wrong on our end.</p>
      <button
        type="button"
        className="btn btn-p"
        onClick={() => {
          router.invalidate();
          reset();
        }}
      >
        Try again
      </button>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Trade OS: the operating system for HVAC and trade companies" },
      {
        name: "description",
        content:
          "CRM, payments, the field app, job photos and load calcs on one login, one customer and one job. Private beta, HVAC first.",
      },
      { name: "theme-color", content: "#0E1012" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Trade OS" },
      { property: "og:image", content: "https://trade-os.pro/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://trade-os.pro/og-image.png" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;600&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/mark.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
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
      <BetaStrip />
      <Nav />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Footer />
    </QueryClientProvider>
  );
}
