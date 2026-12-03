import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ChapterCard } from "@/components/trade/ChapterCard";
import { Button } from "@/components/trade/Button";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/apply")({
  head: () => ({
    meta: [
      { title: "Join The Waitlist — Trade OS" },
      { name: "description", content: "Trade-OS is in private beta. Join the waitlist and I will reach out when your market opens." },
      { property: "og:title", content: "Join The Waitlist — Trade OS" },
      { property: "og:description", content: "Trade-OS is in private beta. Join the waitlist and I will reach out when your market opens." },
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
      setError("Please answer the questions about trucks, techs, office staff, and marketing spend.");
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
      setError("Something went wrong sending that. Try again, or call instead.");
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
    <main>
      <div className="wrap">
          <ChapterCard eyebrow={<>Private Beta</>} title={<>Join The Waitlist</>} subtitle={<>Signups are closed for now. A few questions so I know who's waiting.</>} />
      
          <div className="block">
            <p style={{ textAlign: "center" }}>Trade-OS isn't taking new customers during the beta. I read every waitlist entry myself, and I'll reach out when your market opens. If it's not a fit I'll say so directly, in a sentence instead of a sales sequence.</p>
          </div>

          {sent ? (
            <div className="confirm-panel">
              <p>You're on the waitlist. I read every entry myself and will reach out when your market opens.</p>
            </div>
          ) : (
          <form className="formbox" onSubmit={handleSubmit} noValidate>
            {error ? <div className="form-error" role="alert">{error}</div> : null}
            <div className="field">
              <label htmlFor="f1" className="util">Name &amp; Company <span className="req">*</span></label>
              <input id="f1" name="name_company" type="text" autoComplete="organization" required aria-required="true" />
            </div>
            <div className="field">
              <label htmlFor="f2" className="util">City &amp; State You Serve <span className="req">*</span></label>
              <input id="f2" name="market" type="text" required aria-required="true" />
            </div>
            <div className="field">
              <label htmlFor="f3" className="util">Phone <span className="req">*</span></label>
              <input id="f3" name="phone" type="tel" autoComplete="tel" required aria-required="true" />
            </div>
            <div className="field">
              <label htmlFor="f3b" className="util">Email <span className="req">*</span></label>
              <input id="f3b" name="email" type="email" autoComplete="email" required aria-required="true" />
            </div>
            <div className="field">
              <label htmlFor="f4" className="util">What Share Of Your Work Is Ductless Or Variable-Speed?</label>
              <select id="f4" name="ductless_share" defaultValue="Select one">
                <option>Select one</option>
                <option>It's most of what we do</option>
                <option>A good portion, and growing</option>
                <option>Some, but mostly conventional systems</option>
                <option>Almost none — I want to change that</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f5" className="util">Typical Install Ticket</label>
              <select id="f5" name="typical_ticket" defaultValue="Select one">
                <option>Select one</option>
                <option>Under $8,000</option>
                <option>$8,000–15,000</option>
                <option>$15,000–30,000</option>
                <option>Over $30,000</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f7" className="util">How Many Trucks?</label>
              <select id="f7" name="truck_count" defaultValue="Select one">
                <option>Select one</option>
                <option>1</option>
                <option>2–3</option>
                <option>4–6</option>
                <option>7 or more</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f8" className="util">Field Techs</label>
              <select id="f8" name="field_tech_count" defaultValue="Select one">
                <option>Select one</option>
                <option>Just me</option>
                <option>2–4</option>
                <option>5–9</option>
                <option>10 or more</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f9" className="util">Office Staff</label>
              <select id="f9" name="office_staff" defaultValue="Select one">
                <option>Select one</option>
                <option>None — I handle it</option>
                <option>Part-time or family helps out</option>
                <option>1 full-time</option>
                <option>2 or more</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f10" className="util">Monthly Marketing Spend</label>
              <select id="f10" name="marketing_spend" defaultValue="Select one">
                <option>Select one</option>
                <option>Nothing right now</option>
                <option>Under $1,000</option>
                <option>$1,000–$3,000</option>
                <option>$3,000–$7,000</option>
                <option>$7,000+</option>
              </select>
            </div>
            <div className="field">
              <fieldset>
                <legend className="util">What Are You Running Your Business On?</legend>
                <div className="checkgrid">
                  {TOOL_OPTIONS.map((tool) => (
                    <label key={tool}>
                      <input type="checkbox" name="current_tools" value={tool} />
                      <span>{tool}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
            <div className="field">
              <label htmlFor="f6" className="util">What's Not Working Right Now — Marketing, Ops, Whatever It Is</label>
              <textarea id="f6" name="notes" placeholder="Be blunt. It helps."></textarea>
            </div>
            <div className="hp" aria-hidden="true">
              <label htmlFor="company_website">Company Website</label>
              <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div style={{ textAlign: "center" }}>
              <Button variant="coral" type="submit" disabled={busy}>
                {busy ? "Sending…" : "Join The Waitlist"}
              </Button>
              <p className="form-legal">By joining you agree that Trade-OS may contact you about the beta. See the <Link to="/privacy">Privacy Policy</Link>.</p>
            </div>
          </form>
          )}
        </div>
    </main>
  );
}

