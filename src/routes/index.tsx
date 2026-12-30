import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "Trade OS: run your shop without every call running through you";
const DESC =
  "The operating system for HVAC and trade companies. Give your crew job history, schedules and help from Bach so customers get answers while you work. Private beta, HVAC first.";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "stylesheet", href: storyCss }],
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

import { type CSSProperties, useRef, useState, type ReactNode } from "react";
import storyCss from "../stories.css?url";

const apps = [
  [
    "crm",
    "CRM",
    "Jobs & dispatch",
    "Office",
    "Picking up a customer call",
    "#D9822B",
  ],
  [
    "ottopay",
    "OttoPay",
    "Billing preview",
    "Preview",
    "Getting invoices out",
    "#43D17A",
  ],
  [
    "connect",
    "Connect",
    "Crew & messages",
    "Field",
    "Backing up a new technician",
    "#4EA8FF",
  ],
  [
    "workedge",
    "WorkEdge",
    "Photos & manuals",
    "Job history",
    "Finding the right manual",
    "#F2C14E",
  ],
  [
    "hvac",
    "RhoeFlow",
    "Loads & ducts",
    "Design",
    "Explaining a comfort problem",
    "#6FD3D3",
  ],
  [
    "social",
    "Social Studio",
    "Posts & reviews",
    "Concept",
    "Sharing a finished project",
    "#E879A6",
  ],
] as const;

function Panel() {
  return (
    <div className="box">
      <div className="head">
        <span className="mono">Main panel · Your shop</span>
        <span className="mono" style={{ color: "var(--live)" }}>
          ● Explore apps
        </span>
      </div>
      <div className="rows">
        <div className="bus" />
        {apps.map(([id, name, description], i) => (
          <a key={id} href={"#" + id} className={i % 2 ? "brk r" : "brk"}>
            <span className="sw" />
            <div>
              <div className="n">{name}</div>
              <div className="d">{description}</div>
            </div>
          </a>
        ))}
        {["QuickBooks", "Stripe"].map((name, i) => (
          <div key={name} className={i ? "brk r off" : "brk off"}>
            <span className="sw" />
            <div>
              <div className="n">{name}</div>
              <div className="d">Connector</div>
            </div>
          </div>
        ))}
      </div>
      <a href="#bach" className="main-brk">
        <div className="av">B</div>
        <div>
          <div className="n">Bach · Your AI assistant</div>
          <div className="d">Talk through a job. Decide what comes next.</div>
        </div>
        <span className="mono amp">200A</span>
      </a>
    </div>
  );
}
function Screen({
  file,
  label,
  link,
}: {
  file: string;
  label: string;
  link?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const src = "/stories/" + file + ".webp";
  const open = () => dialog.current?.showModal();
  return (
    <>
      {link ? (
        <button className="link" onClick={open}>
          {link}
        </button>
      ) : (
        <figure>
          <button
            className="zoom"
            onClick={open}
            aria-label={"Enlarge " + label}
          >
            <img loading="lazy" src={src} alt={label} />
            <span className="caption">
              <span>{label}</span>
              <span>Enlarge ↗</span>
            </span>
          </button>
        </figure>
      )}
      <dialog
        ref={dialog}
        aria-label={label}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button onClick={() => dialog.current?.close()}>Close ×</button>
        <img loading="lazy" src={src} alt={label} />
      </dialog>
    </>
  );
}
const prompts = [
  [
    "Manager",
    "Based on these notes, what should I ask the tech before we send another truck?",
  ],
  [
    "Tech",
    "Here’s the model number. What should I check in the manual before I call the office?",
  ],
  [
    "Office",
    "Draft an update for the customer. Explain what we checked and why we need to come back.",
  ],
  [
    "Owner",
    "Walk me through this week’s schedule. Where could we fit in a return visit?",
  ],
];
function Questions() {
  const [role, setRole] = useState(0);
  return (
    <>
      <div className="roles">
        {prompts.map(([name], i) => (
          <button
            key={name}
            aria-pressed={i === role}
            onClick={() => setRole(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="question" aria-live="polite">
        “{prompts[role][1]}”
      </div>
    </>
  );
}
function Labor() {
  const [hours, setHours] = useState(3);
  return (
    <div className="math">
      <div className="mono">Example · Extra crew time</div>
      <label htmlFor="hrs">
        Unplanned hours per job <output>{hours}</output>
      </label>
      <input
        type="range"
        id="hrs"
        min="1"
        max="10"
        value={hours}
        onChange={(e) => setHours(e.target.valueAsNumber)}
      />
      <p>2 installers × $45 per person per hour</p>
      <strong id="cost" aria-live="polite">
        ${hours * 2 * 45}
      </strong>{" "}
      in unplanned labor per job
    </div>
  );
}
function Story({
  id,
  number,
  tag,
  title,
  story,
  outcome,
  details,
  extra,
  tone = "",
  children,
}: {
  id: string;
  number: number;
  tag: string;
  title: string;
  story: string;
  outcome: string;
  details?: string;
  extra?: ReactNode;
  tone?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`chapter ${tone} ${number % 2 === 0 ? "flip" : ""}`}
    >
      <div className="wrap spread">
        <div className="words">
          <div className="mono kick">
            {String(number).padStart(2, "0")} / {tag}
          </div>
          <h2>{title}</h2>
          <p>{story}</p>
          <p className="result">{outcome}</p>
          {extra}
          {details && <div className="keys">{details}</div>}
        </div>
        <div className="art">{children}</div>
      </div>
    </section>
  );
}
const circuits = [
  [
    "connect",
    "Connect",
    "Team chat, calls and texts",
    "#4EA8FF",
    "M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5zM9 11h7M9 14h4",
  ],
  [
    "workedge",
    "WorkEdge Pro",
    "Job photos, video and reports",
    "#F2C14E",
    "M3 8h4l2-3h6l2 3h4v11H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
  ],
  [
    "social",
    "Social Studio",
    "Finished jobs become posts",
    "#E879A6",
    "M9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM9 11l6-4M9 13l6 4",
  ],
  [
    "ottopay",
    "OttoPay",
    "Estimates, invoices, payments",
    "#43D17A",
    "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
  ],
  [
    "hvac",
    "RhoeFlow",
    "HVAC load and duct design",
    "#6FD3D3",
    "M4 20V9l8-6 8 6v11zM8 14q2-2 4 0t4 0",
  ],
] as const;

/** How the apps connect, with Trade OS in the center. */
function HowItConnects() {
  return (
    <section className="wrap connects" aria-labelledby="connects-title">
      <h2 id="connects-title">The operating system for your trade business</h2>
      <p>Each app does one job well. Trade OS ties them together.</p>
      <div className="circuit">
        <div className="core">
          <img src="/mark.svg" width="88" height="88" alt="" />
          <h3>
            Trade <b>OS</b>
          </h3>
          <div className="cc">Central command</div>
          <ul>
            <li>Jobs</li>
            <li>Schedule</li>
            <li>Crew</li>
            <li>Customers</li>
          </ul>
        </div>
        {circuits.map(([id, name, what, color, icon], i) => (
          <a
            key={id}
            href={"#" + id}
            className={i > 2 ? "leg r" : "leg"}
            style={
              { "--c": color, "--row": i > 2 ? (i - 3) * 2 + 2 : i * 2 + 1 } as CSSProperties
            }
          >
            <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
              <path d={icon} />
            </svg>
            <div>
              <div className="n">{name}</div>
              <div className="w">{what}</div>
            </div>
          </a>
        ))}
        <a href="#bach" className="ai-team">
          <svg viewBox="0 0 24 24" width="48" height="48" aria-hidden="true">
            <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
          </svg>
          <div>
            <div className="n">Bach and your AI team</div>
            <div className="w">
              They do the legwork. You approve what matters.
            </div>
          </div>
          <ul>
            <li>Dispatcher</li>
            <li>Front Desk</li>
            <li>Librarian</li>
            <li>Equipment</li>
            <li>Finance</li>
          </ul>
        </a>
      </div>
    </section>
  );
}
function Home() {
  return (
    <main className="stories">
      <div className="wrap">
        <div className="hero">
          <div>
            <div className="tag">
              <span className="dot"></span>
              <span className="mono">Built in a Dallas HVAC shop</span>
            </div>
            <h1>
              Run your shop <em>without every call running through you.</em>
            </h1>
            <p className="lead">
              You’re in an attic when a customer calls for an update. While you
              finish the repair, your office can see the job notes, check the
              schedule and call him back. Trade OS keeps that work moving
              without making you the middleman.
            </p>
            <div className="hero-actions">
              <a className="btn btn-p" href="#how">
                See how it works ↓
              </a>
              <a className="btn btn-g" href="#join">
                Join the waitlist →
              </a>
            </div>
          </div>
          <Panel />
        </div>
      </div>
      <div className="trust-wrap">
        <div className="wrap trust">
          <span>Built by contractors</span>
          <b>·</b>
          <span>Dallas–Fort Worth</span>
          <b>·</b>
          <span>HVAC first</span>
        </div>
      </div>
      <HowItConnects />
      <section className="cinema" id="how">
        <img
          loading="lazy"
          width="800"
          height="422"
          src="/stories/ductless-services.webp"
          alt="An upstairs room at the end of the day"
        />
        <div className="wrap">
          <div className="mono kick">01 / After hours</div>
          <h2>
            It’s 7:47 p.m.
            <br />
            Did anybody call him back?
          </h2>
          <p>
            You’re halfway through dinner when you remember the dad whose little
            girl can’t sleep in her hot bedroom. You promised him an answer by
            five.
          </p>
          <p>
            You reach for your phone. Your kid stops halfway through a story.
            You know how often that happens.
          </p>
        </div>
      </section>
      <div className="wrap pre">
        <div>
          <span className="dot"></span> Inside Big Tex HVAC
        </div>
        <p>
          Here’s how your team could handle the day together. These stories use
          sample jobs, real product screens and labeled previews.
        </p>
      </div>
      <Story
        id="crm"
        number={2}
        tag="CRM · The front desk"
        title="“I already told the last guy.”"
        story="A customer calls about a leaking air handler. He’s already explained it twice. The dispatcher opens the job right on the board, with the problem and priority already there."
        outcome="This time he hears, “I see the leak is marked high priority. Let me check the visit.”"
        details="Customer search   /   Job details   /   Priority"
      >
        <Screen file="jobs" label="Big Tex HVAC · Jobs Board" />
      </Story>
      <Story
        id="routes"
        number={3}
        tag="Dispatch · The morning rush"
        title="“Can you get here before school lets out?”"
        story="Peter starts in McKinney. Angus has a ten o’clock in Plano. A parent needs to leave by three, and a vague arrival window won’t help."
        outcome="The dispatcher can see both routes and drive times. The parent gets a window that works without you calling two trucks to figure it out."
        details="Day routes   /   Technician schedules   /   Map"
      >
        <Screen file="dispatch" label="Big Tex HVAC · Day routes" />
      </Story>
      <Story
        id="phone"
        number={4}
        tag="Trade OS on your phone"
        title="The office is in the truck today."
        story="Your dispatcher is out sick. You’ve just parked at your first stop and the crew wants to know who’s covering the next one."
        outcome="Everyone’s stops are on your phone. The decisions waiting for your OK have their own place, so you can deal with those and get back to the customer at your door."
        tone="glow"
        details="My jobs   /   Everyone   /   Approvals"
      >
        <div className="phones">
          <Screen file="home" label="Office · Home" />
          <Screen file="schedule" label="Office · Schedule" />
        </div>
      </Story>
      <Story
        id="connect"
        number={5}
        tag="Connect · Field support"
        title="The new tech hates making that call."
        story="Two rooms are cool. One is still warm. Your newest tech has a good question but knows the lead is buried on another install."
        outcome="Start with the unit, its history and the manual. Ask Bach what to check, then bring the lead a clearer question if you need a second set of eyes."
        tone="light"
        details="Job chat   /   Equipment   /   Voice questions"
      >
        <div className="duet">
          <img
            loading="lazy"
            width="1200"
            height="903"
            src="/stories/ac-repair.webp"
            alt="Technician inspecting refrigerant lines"
          />
          <Screen file="tech-preview" label="Tech help · Design preview" />
        </div>
      </Story>
      <Story
        id="workedge"
        number={6}
        tag="WorkEdge Pro · Job history"
        title="A second trip for one model number."
        story="The supplier calls back. They need the last three digits on the nameplate. The installer is already across town."
        outcome="The office pulls up the photo the installer saved to the job and checks the model. The installer keeps going. The next tech has the manual waiting on the job."
        details="Job photos   /   Video walkthroughs   /   Files"
      >
        <div className="duet">
          <img
            loading="lazy"
            width="864"
            height="1184"
            src="/stories/heat-pump-installation.webp"
            alt="Outdoor heat pumps along the side of a home"
          />
          <Screen file="manuals" label="WorkEdge · Manuals" />
        </div>
      </Story>
      <Story
        id="bach"
        number={7}
        tag="Bach · Advice for the whole team"
        title="Who helps the person everyone asks?"
        story="Your service manager has ten minutes to decide whether to send a second truck. Give them a place to think it through with the job details in front of them."
        outcome="Open Bach from a job and the record comes along with the question. Nobody has to type the whole story again. Pick a role to see what your team could ask."
        tone="glow"
        extra={<Questions />}
      >
        <Screen file="bach" label="Trade OS · Ask Bach" />
      </Story>
      <Story
        id="hvac"
        number={8}
        tag="RhoeFlow · Comfort and design"
        title="“Are you sure we need a bigger system?”"
        story="The back bedroom is still warm. The homeowner is bracing for an expensive replacement. You want to know why that one room is different."
        outcome="Review the room load and the airflow the duct was designed to deliver. Show what you know and what still needs a measurement."
        tone="light"
        details="Room loads   /   Design conditions   /   Duct layout"
        extra={
          <Screen
            link="See the duct layout ↗"
            file="rhoeflow-duct-tree"
            label="RhoeFlow · Duct layout"
          />
        }
      >
        <div className="duet">
          <img
            loading="lazy"
            width="903"
            height="1200"
            src="/stories/heating-repair.webp"
            alt="A thermal camera inspecting ductwork"
          />
          <Screen
            file="rhoeflow-technical-report"
            label="RhoeFlow · Design report"
          />
        </div>
      </Story>
      <Story
        id="profit"
        number={9}
        tag="Job Estimator · Protecting profit"
        title="“We won the job. Why did we barely break even?”"
        story="The install took longer than planned. Nobody priced the extra hours to get the duct through a tight ceiling. The crew did good work and the shop absorbed the cost."
        outcome="Use an internal worksheet to count equipment, materials and crew time before you quote. Try moving the hours in this example."
        details="Internal costing   /   Labor   /   Materials"
      >
        <div className="estimate">
          <img
            loading="lazy"
            width="903"
            height="1200"
            src="/stories/design-and-install.webp"
            alt="Ductwork above an unfinished ceiling"
          />
          <Labor />
        </div>
      </Story>
      <Story
        id="email"
        number={10}
        tag="Messaging & email · A callback"
        title="It’s 4:30. There’s still time."
        story="Remember the dad with the hot back bedroom? The tech has posted the findings. You’re still on another job. He’s still waiting."
        outcome="Here’s what we want Bach to do in the background. Notice the promise, check whether anyone followed up and put a draft in front of the person who can help. They decide what to send."
        tone="glow"
        details="Customer texts   /   Team notes   /   Draft email"
      >
        <div className="sheet">
          <div className="mono">Communication alerts · Concept</div>
          <div className="thread">
            <small>9:12 AM &nbsp; / &nbsp; Office</small>
            <p>
              We’ll call you by five, even if we’re still waiting on the answer.
            </p>
            <small>3:55 PM &nbsp; / &nbsp; Technician</small>
            <p>
              Need to measure airflow in the back room. I can return tomorrow.
            </p>
            <div className="notice">
              <b>4:30 PM &nbsp; · &nbsp; Bach</b>
              <p>Callback due in 30 minutes. I don’t see an update yet.</p>
              <details>
                <summary>Read sample email</summary>
                <p id="reply">
                  We’d like to check how much air reaches the back bedroom
                  before recommending new equipment. Would tomorrow morning work
                  for you?
                </p>
              </details>
            </div>
          </div>
        </div>
      </Story>
      <Story
        id="ottopay"
        number={11}
        tag="OttoPay · Billing preview"
        title="You finished Friday. The paperwork followed you home."
        story="It’s Saturday morning. The family is ready to leave and you’re trying to remember which parts were included in a repair."
        outcome="The plan for OttoPay is simple. Prepare an itemized invoice while the work is fresh, share a payment link and see which invoices still need attention."
        tone="light"
        details="Invoices   /   Payment links   /   Reminders"
      >
        <div className="invoice">
          <img
            loading="lazy"
            width="900"
            height="1200"
            src="/stories/ac-replacement.webp"
            alt="Crew installing an outdoor unit"
          />
          <div className="sheet">
            <div className="mono">Sample invoice · Big Tex HVAC</div>
            <h3>Service visit</h3>
            <div>
              Diagnostic visit <b>$95</b>
            </div>
            <div>
              Repair labor <b>$145</b>
            </div>
            <div>
              Parts <b>$60</b>
            </div>
            <div className="total">
              Subtotal <b>$300</b>
            </div>
            <small>Illustrative amounts · Before tax</small>
          </div>
        </div>
      </Story>
      <Story
        id="social"
        number={12}
        tag="Social Studio · Publishing concept"
        title="You finish the job. Who gets to see it?"
        story="A restaurant owner wanted a comfortable dining room without giving up the look of the space. The crew figured it out. Then everyone moved on to the next job."
        outcome="With permission, turn a finished project into a short story that helps the next customer see what your crew can do."
        details="Project photos   /   Post drafts   /   Reviews"
      >
        <div className="post">
          <img
            loading="lazy"
            width="1200"
            height="903"
            src="/stories/commercial-services.webp"
            alt="Ceiling cassette in a restaurant dining room"
          />
          <div className="sheet">
            <div className="mono">Example post · Big Tex HVAC</div>
            <p>
              Where do you put the AC when the owner loves the exposed ceiling?
              Look up. This ceiling cassette leaves the walls free for the
              artwork.
            </p>
          </div>
        </div>
      </Story>
      <section className="cinema closeout">
        <img
          loading="lazy"
          width="1200"
          height="800"
          src="/stories/hero-home-office.webp"
          alt="A quiet moment at home"
        />
        <div className="wrap">
          <div className="mono kick">Back at the dinner table</div>
          <h2>“We called him at 4:35. I’ve got tomorrow covered.”</h2>
          <p>
            His daughter’s room is on tomorrow’s schedule. He knows what happens
            next. And tonight, when your kid starts telling you a story, you
            hear the whole thing.
          </p>
        </div>
      </section>
      <section id="apps" className="wrap section">
        <div className="mono kick">Explore the shop</div>
        <h2>Where does your day get away from you?</h2>
        <div className="apps">
          {apps.map(([id, name, , tag, text, color]) => (
            <a className="app" href={"#" + id} key={id}>
              <div className="i" style={{ color }}>
                ↗
              </div>
              <span className="mono">{tag}</span>
              <h3>{name}</h3>
              <p>{text}</p>
            </a>
          ))}
        </div>
        <div className="origin">
          <span className="mono pill">Truficient Heating &amp; Air · DFW</span>
          <h3>
            We know what it’s like to finish a ten-hour day and start the office
            work.
          </h3>
          <p>
            We’re building Trade OS inside our own HVAC company in Dallas–Fort
            Worth. We want the tech in the attic to have backup, the person
            answering the phone to have answers, and the owner to sit down to
            dinner knowing the customer got that call.
          </p>
        </div>
        <div className="cta" id="join">
          <div className="mono kick">Private beta · Texas HVAC first</div>
          <h2>What’s keeping you at work after hours?</h2>
          <p className="sub">
            We’re inviting Texas HVAC shops first. Join the waitlist and we’ll
            reach out when there’s room for your team.
          </p>
          <Link className="btn btn-p" to="/apply">
            Join the waitlist →
          </Link>
          <p className="mono">No card needed · We read every entry</p>
        </div>
      </section>
    </main>
  );
}
