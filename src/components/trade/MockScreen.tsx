import type { ReactNode } from "react";
import type { MockKind } from "@/lib/apps";

/**
 * Preview screens drawn in HTML for apps that don't have a demo account yet.
 * Every name, number, and address here is made up for the demo company
 * "Big Tex HVAC".
 */

function Window({ app, path, children }: { app: string; path: string; children: ReactNode }) {
  return (
    <div className="mk-window" aria-hidden="true">
      <div className="mk-bar">
        <span className="mk-dots"><i /><i /><i /></span>
        <span className="util mk-path">{path}</span>
        <span className="util mk-app">{app}</span>
      </div>
      <div className="mk-body">{children}</div>
    </div>
  );
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="mk-phone" aria-hidden="true">
      <div className="mk-notch" />
      <div className="mk-phone-body">{children}</div>
    </div>
  );
}

function Pill({ tone = "", children }: { tone?: "" | "ok" | "hi" | "accent" | "cool"; children: ReactNode }) {
  return <span className={`mk-pill${tone ? ` mk-pill--${tone}` : ""}`}>{children}</span>;
}

function CrmJobs() {
  const cols: { stage: string; jobs: { name: string; what: string; amt: string; tag?: ReactNode }[] }[] = [
    {
      stage: "New Leads",
      jobs: [
        { name: "Okafor", what: "Ductless, 2 zones", amt: "—", tag: <Pill tone="cool">Website</Pill> },
        { name: "Lindqvist", what: "No heat upstairs", amt: "—", tag: <Pill tone="cool">Phone</Pill> },
      ],
    },
    {
      stage: "Estimate Sent",
      jobs: [
        { name: "Whitaker", what: "1963 ranch, full system", amt: "$18,400", tag: <Pill tone="hi">Opened 2×</Pill> },
        { name: "Delgado", what: "Hyper-heat 3-zone", amt: "$14,250" },
      ],
    },
    {
      stage: "Sold",
      jobs: [{ name: "Brennan", what: "Attic air handler", amt: "$9,800", tag: <Pill tone="ok">Deposit paid</Pill> }],
    },
    {
      stage: "Install",
      jobs: [{ name: "Ramos", what: "4-zone, Thu 8 AM", amt: "$22,100", tag: <Pill tone="accent">Crew B</Pill> }],
    },
  ];
  return (
    <Window app="Trade OS CRM" path="admin / jobs">
      <div className="mk-toolbar">
        <b className="mk-h">Jobs</b>
        <span className="mk-search">Search customers, addresses, jobs…</span>
        <span className="mk-btn">+ New job</span>
      </div>
      <div className="mk-board">
        {cols.map((c) => (
          <div className="mk-col" key={c.stage}>
            <div className="util mk-col-h">
              {c.stage} <span>{c.jobs.length}</span>
            </div>
            {c.jobs.map((j) => (
              <div className="mk-job" key={j.name}>
                <b>{j.name}</b>
                <span>{j.what}</span>
                <div className="mk-job-foot">
                  <span className="util">{j.amt}</span>
                  {j.tag}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Window>
  );
}

function CrmRecord() {
  const feed: { app: string; text: string; when: string }[] = [
    { app: "OttoPay", text: "Deposit invoice drafted, waiting on your OK", when: "Today" },
    { app: "Email", text: "Estimate emailed, opened twice", when: "Yesterday" },
    { app: "RhoeFlow", text: "Load calc finished: 31,400 Btu/h cooling", when: "Mon" },
    { app: "WorkEdge", text: "14 photos from the walk-through", when: "Mon" },
    { app: "Website", text: "Lead from the ductless page", when: "Last week" },
  ];
  return (
    <Window app="Trade OS CRM" path="admin / customers / whitaker">
      <div className="mk-record">
        <div className="mk-rec-side">
          <span className="mk-avatar">DW</span>
          <b className="mk-h">Dana Whitaker</b>
          <span className="mk-muted">1418 Demo Ridge Rd</span>
          <span className="mk-muted">(555) 010-2244</span>
          <div className="mk-kv">
            <span>Home</span><b>1963 ranch, 1,850 sq ft</b>
            <span>Source</span><b>Website · ductless page</b>
            <span>Stage</span><b>Estimate sent</b>
          </div>
        </div>
        <div className="mk-rec-main">
          <div className="util mk-col-h">Everything on this job</div>
          {feed.map((f) => (
            <div className="mk-feed" key={f.app + f.text}>
              <Pill tone={f.app === "OttoPay" ? "ok" : f.app === "RhoeFlow" ? "cool" : f.app === "Email" ? "hi" : "accent"}>{f.app}</Pill>
              <span>{f.text}</span>
              <span className="util mk-when">{f.when}</span>
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}

function BachChat() {
  return (
    <Window app="Bach" path="assistant">
      <div className="mk-chat">
        <div className="mk-msg mk-msg--me">Whitaker said yes on the phone. Send the deposit invoice and get the install on the calendar.</div>
        <div className="mk-msg">
          Here's what I'll do on the Whitaker job:
          <ol>
            <li>Mark the estimate sold in the CRM</li>
            <li>Draft a 30% deposit invoice in OttoPay: <b>$5,520</b></li>
            <li>Hold Thursday the 14th for Crew B</li>
          </ol>
          The invoice goes to the customer, so it waits for your OK.
          <div className="mk-actions">
            <span className="mk-btn">Send invoice</span>
            <span className="mk-btn mk-btn--ghost">Edit first</span>
          </div>
        </div>
        <div className="mk-steps">
          <span><i className="mk-ok">✓</i> CRM: estimate marked sold</span>
          <span><i className="mk-ok">✓</i> Calendar: Thu, Crew B held</span>
          <span><i className="mk-wait">•</i> OttoPay: invoice waiting on you</span>
        </div>
      </div>
      <div className="mk-input">Ask Bach anything, or hold to talk…</div>
    </Window>
  );
}

function BachConnect() {
  return (
    <Window app="Bach" path="assistant · connections">
      <div className="mk-chat">
        <div className="mk-msg mk-msg--me">Connect WorkEdge so the crews' photos show up on our jobs.</div>
        <div className="mk-msg">
          I can do that. You're a super admin, so here's the plan:
          <div className="mk-connect">
            <span className="mk-logo">WE</span>
            <div>
              <b>WorkEdge Pro</b>
              <span className="mk-muted">Read jobs, photos, and equipment</span>
            </div>
            <Pill tone="hi">Waiting on you</Pill>
          </div>
          Approve it on the WorkEdge side and I'll finish the rest. No keys to copy.
        </div>
        <div className="mk-msg">
          <b>Connected.</b> 38 jobs matched by address. New photos will show on the job in the CRM.
        </div>
      </div>
      <div className="mk-input">Ask Bach anything, or hold to talk…</div>
    </Window>
  );
}

function OttopayInvoice() {
  const lines = [
    ["Outdoor unit, 3-ton hyper-heat", "1", "$7,950"],
    ["Ducted air handler", "1", "$3,880"],
    ["Line set, pad, and electrical", "1", "$2,140"],
    ["Ductwork per duct design", "1", "$2,630"],
    ["Labor, 2-day install", "1", "$1,800"],
  ];
  return (
    <Window app="OttoPay" path="invoices / INV-1042">
      <div className="mk-invoice">
        <div className="mk-inv-head">
          <div>
            <b className="mk-h">Big Tex HVAC</b>
            <span className="mk-muted">Invoice INV-1042 · from estimate EST-0318</span>
          </div>
          <Pill tone="hi">Deposit due</Pill>
        </div>
        <div className="mk-muted">Bill to: Dana Whitaker</div>
        <table className="mk-table">
          <tbody>
            {lines.map(([d, q, a]) => (
              <tr key={d}>
                <td>{d}</td>
                <td className="util">{q}</td>
                <td className="util">{a}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mk-totals">
          <span>Total</span><b className="util">$18,400</b>
          <span>Deposit, 30%</span><b className="util">$5,520</b>
          <span>Balance at completion</span><b className="util">$12,880</b>
        </div>
        <div className="mk-actions">
          <span className="mk-btn">Send with pay link</span>
          <span className="mk-btn mk-btn--ghost">Preview</span>
        </div>
      </div>
    </Window>
  );
}

function OttopayBooks() {
  const bars = [62, 48, 75, 54, 88, 70];
  return (
    <Window app="OttoPay" path="books / this month">
      <div className="mk-stats">
        <div><span className="util">Invoiced</span><b>$84,200</b></div>
        <div><span className="util">Paid</span><b>$61,750</b></div>
        <div><span className="util">Still out</span><b>$22,450</b></div>
      </div>
      <div className="mk-chart">
        {bars.map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="util mk-chart-x">
        <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
      </div>
      <div className="mk-feed"><Pill tone="ok">Paid</Pill><span>Brennan · deposit</span><span className="util mk-when">$2,940</span></div>
      <div className="mk-feed"><Pill tone="hi">Due</Pill><span>Whitaker · deposit</span><span className="util mk-when">$5,520</span></div>
      <div className="mk-feed"><Pill>Expense</Pill><span>Supply house · line sets</span><span className="util mk-when">$1,186</span></div>
    </Window>
  );
}

function MessagingChat() {
  return (
    <Window app="Trade OS Messaging" path="#crew-b · install">
      <div className="mk-msgr">
        <div className="mk-channels">
          <span className="util mk-col-h">Groups</span>
          <span className="mk-ch is-on"># crew-b</span>
          <span className="mk-ch"># office</span>
          <span className="mk-ch"># service</span>
          <span className="util mk-col-h">Direct</span>
          <span className="mk-ch">Luis R.</span>
          <span className="mk-ch">Bach</span>
        </div>
        <div className="mk-thread">
          <div className="mk-jobcard">
            <Pill tone="accent">Job</Pill>
            <span><b>Whitaker</b> · 1963 ranch · Thu 8 AM</span>
          </div>
          <div className="mk-say">
            <b>Office</b>
            <span>Duct design and photos are on the job. Air handler goes in the attic.</span>
          </div>
          <div className="mk-say">
            <b>Luis R.</b>
            <span>¿Ya llegó el material a la bodega?</span>
            <span className="mk-tr">Translated: Has the material arrived at the warehouse?</span>
          </div>
          <div className="mk-say">
            <b>Bach</b>
            <span>Sí. El pedido llegó ayer y está en el estante 4.</span>
            <span className="mk-tr">Translated: Yes. The order came in yesterday and it's on shelf 4.</span>
          </div>
        </div>
      </div>
    </Window>
  );
}

function MessagingCall() {
  return (
    <Window app="Trade OS Messaging" path="calls · sales line">
      <div className="mk-call">
        <span className="util mk-col-h">Incoming call · sales line</span>
        <span className="mk-avatar mk-avatar--lg">DW</span>
        <b className="mk-h">Dana Whitaker</b>
        <span className="mk-muted">(555) 010-2244</span>
        <div className="mk-kv mk-kv--center">
          <span>Open job</span><b>1963 ranch · estimate sent</b>
          <span>Last contact</span><b>Estimate email, opened twice</b>
        </div>
        <div className="mk-actions">
          <span className="mk-btn mk-btn--ok">Answer</span>
          <span className="mk-btn mk-btn--ghost">Text back</span>
        </div>
        <span className="mk-muted mk-small">Calls and texts save to the customer's record, visible to admins.</span>
      </div>
    </Window>
  );
}

function EmailThread() {
  return (
    <Window app="Trade OS Email" path="customers / whitaker / email">
      <div className="mk-mail">
        <div className="mk-mail-head">
          <b className="mk-h">Your Whitaker estimate</b>
          <Pill tone="hi">Tracked · opened 2×</Pill>
        </div>
        <div className="mk-muted">From office@bigtexhvac.example · Gmail</div>
        <div className="mk-muted">To dana.whitaker@example.com</div>
        <p>Hi Dana,</p>
        <p>Thanks for having us out Monday. Your estimate is attached, along with the load calculation for the house and the duct layout we talked about.</p>
        <p>Happy to walk through it by phone any time this week.</p>
        <div className="mk-attach">
          <span>📎 Estimate EST-0318.pdf</span>
          <span>📎 Homeowner report.pdf</span>
        </div>
        <div className="mk-steps">
          <span><i className="mk-ok">✓</i> Saved to Dana Whitaker's record</span>
          <span><i className="mk-ok">✓</i> Opened Tue 7:42 PM and Wed 9:15 AM</span>
        </div>
      </div>
    </Window>
  );
}

function PhoneTechHelp() {
  return (
    <Phone>
      <div className="util mk-col-h">Tech help</div>
      <b className="mk-h">What job are you at?</b>
      <div className="mk-search mk-search--full">1418 Demo Ridge</div>
      <div className="mk-pjob">
        <b>Whitaker</b>
        <span className="mk-muted">1418 Demo Ridge Rd · 1963 ranch</span>
      </div>
      <div className="util mk-col-h">Equipment on this job</div>
      <div className="mk-equip is-on">
        <b>Outdoor unit, 3-ton</b>
        <span className="mk-muted">Installed 2026 · manual + submittal</span>
      </div>
      <div className="mk-equip">
        <b>Ducted air handler</b>
        <span className="mk-muted">Attic · manual + wiring diagram</span>
      </div>
      <div className="mk-equip mk-equip--add">+ Snap a data plate to add equipment</div>
      <div className="mk-input mk-input--phone">Describe the problem…</div>
    </Phone>
  );
}

function PhoneHome() {
  return (
    <Phone>
      <div className="util mk-col-h">Thursday</div>
      <b className="mk-h">Today's jobs</b>
      <div className="mk-pjob">
        <span className="util">8:00 AM</span>
        <b>Whitaker · install</b>
        <span className="mk-muted">1418 Demo Ridge Rd</span>
      </div>
      <div className="mk-pjob">
        <span className="util">2:30 PM</span>
        <b>Ramos · service</b>
        <span className="mk-muted">Filter and coil clean</span>
      </div>
      <div className="mk-tabs">
        <span className="is-on">Jobs</span>
        <span>Chat</span>
        <span>Tech help</span>
        <span>Bach</span>
      </div>
    </Phone>
  );
}

function WorkedgeLibrary() {
  const rows = [
    ["Outdoor unit, 3-ton hyper-heat", "Manual · Submittal · Wiring", "12 jobs"],
    ["Ducted air handler, 36k", "Manual · Submittal", "9 jobs"],
    ["Wall-mounted head, 9k", "Manual · Submittal · Error codes", "21 jobs"],
    ["Branch box, 5-port", "Manual · Wiring", "4 jobs"],
  ];
  return (
    <Window app="WorkEdge Pro" path="equipment library">
      <div className="mk-toolbar">
        <b className="mk-h">Equipment library</b>
        <span className="mk-search">Search model or type…</span>
      </div>
      <table className="mk-table">
        <tbody>
          {rows.map(([m, d, n]) => (
            <tr key={m}>
              <td><b>{m}</b></td>
              <td className="mk-muted">{d}</td>
              <td className="util">{n}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <span className="mk-muted mk-small">Each document is stored once per model and shared by every job that uses it.</span>
    </Window>
  );
}

const MOCKS: Record<MockKind, () => ReactNode> = {
  "crm-jobs": CrmJobs,
  "crm-record": CrmRecord,
  "bach-chat": BachChat,
  "bach-connect": BachConnect,
  "ottopay-invoice": OttopayInvoice,
  "ottopay-books": OttopayBooks,
  "messaging-chat": MessagingChat,
  "messaging-call": MessagingCall,
  "email-thread": EmailThread,
  "phone-techhelp": PhoneTechHelp,
  "phone-home": PhoneHome,
  "workedge-library": WorkedgeLibrary,
};

export function MockScreen({ kind }: { kind: MockKind }) {
  const Mock = MOCKS[kind];
  return <Mock />;
}
