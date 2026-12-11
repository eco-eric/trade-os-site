import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/apply")({
  head: () => ({
    meta: [
      { title: "Join the waitlist · Trade OS" },
      {
        name: "description",
        content:
          "Trade OS is in private beta and not taking new signups yet. Join the waitlist and we'll reach out when we open up.",
      },
      { property: "og:title", content: "Join the waitlist · Trade OS" },
      {
        property: "og:description",
        content:
          "Trade OS is in private beta and not taking new signups yet. Join the waitlist and we'll reach out when we open up.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Apply,
});

const RATE_KEY = "tradeos_apply_last_submit";
const RATE_MS = 60_000;

const TOOL_OPTIONS = [
  "ServiceTitan",
  "Housecall Pro",
  "Jobber",
  "FieldEdge",
  "Workiz",
  "QuickBooks",
  "Spreadsheets or paper",
  "Google Workspace",
  "Stripe",
  "Angi, Thumbtack, or similar lead services",
  "Other",
];

function Apply() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — real people leave this empty.
    if (String(data.get("company_website") ?? "").trim() !== "") {
      setSent(true);
      return;
    }

    // Simple client-side rate limit.
    try {
      const last = Number(window.localStorage.getItem(RATE_KEY) ?? 0);
      if (last && Date.now() - last < RATE_MS) {
        setError("You just joined the waitlist. Give it a minute before sending another.");
        return;
      }
    } catch {
      /* storage unavailable — continue */
    }

    const pick = (v: FormDataEntryValue | null) => {
      const s = String(v ?? "").trim();
      return s === "" || s === "Select one" ? null : s;
    };

    const tools = data.getAll("current_tools").map((v) => String(v));

    const payload = {
      name_company: String(data.get("name_company") ?? "").trim(),
      market: String(data.get("market") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      ductless_share: pick(data.get("ductless_share")),
      typical_ticket: pick(data.get("typical_ticket")),
      truck_count: pick(data.get("truck_count")),
      field_tech_count: pick(data.get("field_tech_count")),
      office_staff: pick(data.get("office_staff")),
      marketing_spend: pick(data.get("marketing_spend")),
      current_tools: tools,
      notes: String(data.get("notes") ?? "").trim() || null,
    };

    if (!payload.name_company || !payload.market || !payload.phone || !payload.email) {
      setError("Please fill in your name & company, market, phone, and email.");
      return;
    }

    if (
      !payload.truck_count ||
      !payload.field_tech_count ||
      !payload.office_staff ||
      !payload.marketing_spend
    ) {
      setError(
        "Please answer the questions about trucks, techs, office staff, and marketing spend.",
      );
      return;
    }

    if (tools.length === 0) {
      setError("Please pick at least one thing you're running your business on.");
      return;
    }

    setBusy(true);
    const { error: insertError } = await supabase.from("applications").insert(payload);
    setBusy(false);

    if (insertError) {
      setError("Something went wrong sending that. Please try again.");
      return;
    }

    try {
      window.localStorage.setItem(RATE_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
    setSent(true);
  }

  return (
    <main className="wrap">
      <div className="ap">
        <div>
          <div className="tag">
            <span className="dot" />
            <span className="mono">Private beta · Waitlist</span>
          </div>
          <h1>
            Get on the list for <em>Trade OS.</em>
          </h1>
          <p className="lead" style={{ fontSize: 19, marginTop: 22, marginBottom: 0 }}>
            We&rsquo;re in private beta and not taking new signups yet. Tell us how your shop runs
            today and we&rsquo;ll reach out when we open up, HVAC companies in Texas first.
          </p>
          <div className="steps">
            <div>
              <b>1 · You join the waitlist</b>
              <span>Five minutes. No card, no pricing talk.</span>
            </div>
            <div>
              <b>2 · We call you</b>
              <span>When a spot opens, a short owner-to-owner call to see if it fits.</span>
            </div>
            <div>
              <b>3 · We wire you in</b>
              <span>
                We import your customers, jobs and pricing and switch on the apps you need.
              </span>
            </div>
          </div>
          <p className="mono ap-note" style={{ marginTop: 30 }}>
            Your answers stay with us. Read the <Link to="/privacy">privacy policy</Link>.
          </p>
        </div>

        {sent ? (
          <div className="confirm" role="status">
            <span className="mono kick">You&rsquo;re on the list</span>
            <h3>Thanks. We&rsquo;ll be in touch.</h3>
            <p>
              We read every entry ourselves and will reach out when a spot opens in your market.
            </p>
          </div>
        ) : (
          <form className="form" onSubmit={handleSubmit} noValidate>
            {error ? (
              <div className="form-error" role="alert">
                {error}
              </div>
            ) : null}

            <fieldset className="grp">
              <legend className="mono">01 · You and your company</legend>
              <div className="f2">
                <div>
                  <label htmlFor="f1">
                    Your name and company <span className="req">*</span>
                  </label>
                  <input
                    className="in"
                    id="f1"
                    name="name_company"
                    type="text"
                    autoComplete="organization"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="f2">
                    Market / metro <span className="req">*</span>
                  </label>
                  <input
                    className="in"
                    id="f2"
                    name="market"
                    type="text"
                    placeholder="Dallas–Fort Worth"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="f3b">
                    Email <span className="req">*</span>
                  </label>
                  <input
                    className="in"
                    id="f3b"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="f3">
                    Phone <span className="req">*</span>
                  </label>
                  <input
                    className="in"
                    id="f3"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="grp">
              <legend className="mono">02 · Your shop</legend>
              <div className="f3">
                <Select
                  id="f7"
                  name="truck_count"
                  label="Trucks"
                  required
                  options={["1", "2–3", "4–6", "7 or more"]}
                />
                <Select
                  id="f8"
                  name="field_tech_count"
                  label="Field techs"
                  required
                  options={["Just me", "2–4", "5–9", "10 or more"]}
                />
                <Select
                  id="f9"
                  name="office_staff"
                  label="Office staff"
                  required
                  options={[
                    "None — I handle it",
                    "Part-time or family helps out",
                    "1 full-time",
                    "2 or more",
                  ]}
                />
              </div>
              <div className="f3" style={{ marginTop: 12 }}>
                <Select
                  id="f5"
                  name="typical_ticket"
                  label="Typical install"
                  options={["Under $8,000", "$8,000–15,000", "$15,000–30,000", "Over $30,000"]}
                />
                <Select
                  id="f4"
                  name="ductless_share"
                  label="Ductless share"
                  options={[
                    "It's most of what we do",
                    "A good portion, and growing",
                    "Some, but mostly conventional systems",
                    "Almost none — I want to change that",
                  ]}
                />
                <Select
                  id="f10"
                  name="marketing_spend"
                  label="Marketing / month"
                  required
                  options={[
                    "Nothing right now",
                    "Under $1,000",
                    "$1,000–$3,000",
                    "$3,000–$7,000",
                    "$7,000+",
                  ]}
                />
              </div>
            </fieldset>

            <fieldset className="grp">
              <legend className="mono">
                03 · What you use today <span className="req">*</span>
              </legend>
              <div className="chips">
                {TOOL_OPTIONS.map((tool) => (
                  <label key={tool}>
                    <input type="checkbox" name="current_tools" value={tool} />
                    <span>{tool}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grp">
              <label htmlFor="f6">
                What&rsquo;s the most painful part of running the shop right now?
              </label>
              <textarea className="in" id="f6" name="notes" placeholder="Be blunt. It helps." />
            </div>

            <div className="hp" aria-hidden="true">
              <label htmlFor="company_website">Company Website</label>
              <input
                id="company_website"
                name="company_website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <button className="btn btn-p" type="submit" disabled={busy} style={{ width: "100%" }}>
              {busy ? "Sending…" : "Join the waitlist →"}
            </button>
            <p className="form-legal">
              By joining you agree that Trade OS may contact you about the beta. See the{" "}
              <Link to="/privacy">privacy policy</Link>.
            </p>
          </form>
        )}
      </div>
    </main>
  );
}

function Select({
  id,
  name,
  label,
  options,
  required,
}: {
  id: string;
  name: string;
  label: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id}>
        {label} {required ? <span className="req">*</span> : null}
      </label>
      <select className="in" id={id} name={name} defaultValue="Select one" required={required}>
        <option>Select one</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
