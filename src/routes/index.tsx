import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "Trade OS: run the whole shop from one panel";
const DESC =
  "The operating system for HVAC and trade companies. CRM, payments, the field app, job photos and load calcs share one login, one customer and one job. Private beta, HVAC first.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "https://trade-os.pro/" },
    ],
  }),
  component: Home,
});

const BREAKERS: { n: string; d: string; off?: boolean }[] = [
  { n: "CRM", d: "Leads, jobs, estimates" },
  { n: "OttoPay", d: "Invoices & payments" },
  { n: "Connect", d: "Field app & phones" },
  { n: "WorkEdge", d: "Photos & job memory" },
  { n: "RhoeFlow", d: "Manual J · S · D" },
  { n: "Social Studio", d: "Posts & reviews" },
  { n: "QuickBooks", d: "Connector", off: true },
  { n: "Stripe", d: "Connector", off: true },
];

const FLOW = [
  { app: "Connect", h: "Call", p: "Business line rings the team with the customer on screen." },
  { app: "CRM", h: "Book", p: "Visit lands on the board, calendar and map." },
  { app: "WorkEdge", h: "Capture", p: "Photos filed by job; nameplates read automatically." },
  { app: "RhoeFlow", h: "Size", p: "Manual J load calc from the photos and floor plan." },
  { app: "CRM", h: "Estimate", p: "Your pricing and equipment catalog, built in minutes." },
  { app: "OttoPay", h: "Get paid", p: "Invoice by text, card or bank, reminders handled." },
];

const APPS = [
  {
    c: "#D9822B",
    tag: "Office",
    h: "CRM",
    p: "Leads, pipeline, jobs board, calendar, map and estimates with your own pricing.",
  },
  {
    c: "#43D17A",
    tag: "Money",
    h: "OttoPay",
    p: "Invoices by text or email, card and bank payments, reminders, card on file.",
  },
  {
    c: "#4EA8FF",
    tag: "Field",
    h: "Connect",
    p: "The crew's app: today's jobs, directions, tech help with Bach, and the business phone line.",
  },
  {
    c: "#F2C14E",
    tag: "Field",
    h: "WorkEdge",
    p: "Job photos and videos filed by job, nameplate reads, shareable reports.",
  },
  {
    c: "#6FD3D3",
    tag: "Engineering",
    h: "RhoeFlow",
    p: "Manual J, S and D from photos and a traced floor plan, in plain language.",
  },
  {
    c: "#E879A6",
    tag: "Marketing",
    h: "Social Studio",
    p: "Posts and review requests from real finished jobs.",
  },
];

function Home() {
  return (
    <main>
      <div className="wrap">
        <div className="hero">
          <div>
            <div className="tag">
              <span className="dot" />
              <span className="mono">Private beta · HVAC first</span>
            </div>
            <h1>
              Run the whole shop from <em>one panel.</em>
            </h1>
            <p className="lead">
              Trade OS is the operating system for HVAC and trade companies. CRM, payments, the
              field app, job photos and load calcs share one login, one customer and one job. Bach,
              your AI, watches every circuit.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-p" to="/apply">
                Join the waitlist →
              </Link>
              <a className="btn btn-g" href="#how">
                See how it&rsquo;s wired
              </a>
            </div>
            <p className="mono hero-note">
              We&rsquo;re in private beta and not taking new signups yet.
            </p>
          </div>

          <div
            className="box"
            aria-label="Illustration: Trade OS apps as breakers on one electrical panel"
          >
            <div className="head">
              <span className="mono">Main panel · Your shop</span>
              <span className="mono" style={{ color: "var(--live)" }}>
                ● All circuits live
              </span>
            </div>
            <div className="rows">
              <div className="bus" />
              {BREAKERS.map((b, i) => (
                <div key={b.n} className={`brk${i % 2 ? " r" : ""}${b.off ? " off" : ""}`}>
                  <span className="sw" />
                  <div>
                    <div className="n">{b.n}</div>
                    <div className="d">{b.d}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="main-brk">
              <div className="av">B</div>
              <div>
                <div className="n">Bach · main breaker</div>
                <div className="d">Sees every job. Sends the next move.</div>
              </div>
              <span className="mono amp">200A</span>
            </div>
          </div>
        </div>
      </div>

      <div className="trust-wrap">
        <div className="wrap trust">
          <span className="mono">Built inside a working HVAC company</span>
          <span>Truficient Heating &amp; Air</span>
          <span>Dallas&ndash;Fort Worth</span>
          <span>Reads Mitsubishi DSB quotes</span>
        </div>
      </div>

      <section className="wrap section" id="how">
        <div className="mono kick">01 · The problem</div>
        <h2>Six apps that never talk. You end up being the wire.</h2>
        <p className="sub">
          A CRM here, invoicing there, photos on a tech&rsquo;s phone, pricing in a spreadsheet.
          Trade OS replaces the tangle with one panel every app plugs into.
        </p>
        <div className="grid3">
          <div className="card">
            <div className="ic">01</div>
            <h3>One customer, one job</h3>
            <p>
              Every app reads the same record. No re-typing addresses, no lost photos, no
              &ldquo;which version is right&rdquo;.
            </p>
          </div>
          <div className="card">
            <div className="ic">02</div>
            <h3>Plug in what you use</h3>
            <p>
              QuickBooks, Stripe, Google and supplier price lists dock as connectors. Nothing to rip
              out.
            </p>
          </div>
          <div className="card">
            <div className="ic">03</div>
            <h3>Owner holds the key</h3>
            <p>
              Your back office sets users, roles and what the AI may do. Techs never configure
              anything.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section bach" id="bach">
        <div>
          <div className="mono kick">02 · Bach</div>
          <h2>An AI that knows your jobs, not just your inbox.</h2>
          <p className="sub">
            Bach sits at the center of the panel. Information flows in from every app; Bach sends
            action back out, and asks before anything that touches a customer or money.
          </p>
        </div>
        <div className="chat">
          <span className="mono chat-label">Example conversation</span>
          <div className="msg">
            <div className="who">
              <div className="av">B</div>
              <b>Bach</b>
              <span className="mono" style={{ marginLeft: "auto" }}>
                6:42 AM
              </span>
            </div>
            Three no-cool calls came in overnight. I booked two for this morning. Mike&rsquo;s truck
            already has the 3-ton condenser for the Plano install.
            <div className="acts">
              <span>Approve estimate · 4512 Elm</span>
              <span>Call customer</span>
              <span>Later</span>
            </div>
          </div>
          <div className="msg me">Text the Elm St customer that we&rsquo;ll be there by 10.</div>
          <div className="msg">
            <div className="who">
              <div className="av">B</div>
              <b>Bach</b>
            </div>
            Drafted. It goes out from your business line once you approve.
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="mono kick">03 · One job, end to end</div>
        <h2>From the first ring to money in the bank.</h2>
        <div className="flow">
          {FLOW.map((f) => (
            <div className="st" key={f.h}>
              <div className="mono">{f.app}</div>
              <h4>{f.h}</h4>
              <p>{f.p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section" id="apps">
        <div className="mono kick">04 · The circuits</div>
        <h2>Six apps. One panel.</h2>
        <p className="sub">
          Turn on what you need. Every app shares the same customers, jobs, people and login.
        </p>
        <div className="apps">
          {APPS.map((a) => (
            <div className="app" key={a.h}>
              <div className="i" style={{ background: a.c }} />
              <span className="mono">{a.tag}</span>
              <h3>{a.h}</h3>
              <p>{a.p}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="paper" id="hvac">
        <section className="wrap section">
          <div className="mono kick">05 · Speaks HVAC</div>
          <h2>Made for the shop that runs no-cool calls in July.</h2>
          <div className="hv">
            <div>
              <b>Manual J</b>
              <span>Room-by-room load calcs, not rule-of-thumb tonnage.</span>
            </div>
            <div>
              <b>Nameplates</b>
              <span>Model and serial pulled from a photo.</span>
            </div>
            <div>
              <b>Agreements</b>
              <span>Maintenance contracts that renew themselves.</span>
            </div>
            <div>
              <b>Surge-ready</b>
              <span>Bach triages the 100° week so you don&rsquo;t.</span>
            </div>
          </div>
          <div className="origin">
            <span className="mono pill">
              Truficient Heating &amp; Air · Dallas&ndash;Fort Worth
            </span>
            <h3>Built inside a working HVAC company, not a software office.</h3>
            <p>
              Trade OS runs Truficient every day: the calls, the installs, the estimates and the
              invoices. Every feature has to survive a real July before it ships to anyone else.
            </p>
          </div>
        </section>
      </div>

      <section className="wrap section">
        <div className="cta">
          <div className="mono kick">Private beta</div>
          <h2>Wire your shop into Trade OS.</h2>
          <p className="sub">
            We&rsquo;re not taking new signups during the beta. Join the waitlist and we&rsquo;ll
            reach out when we open up, HVAC companies in Texas first.
          </p>
          <Link className="btn btn-p" to="/apply">
            Join the waitlist →
          </Link>
          <p className="mono">No pricing yet · No card needed · We read every entry</p>
        </div>
      </section>
    </main>
  );
}
