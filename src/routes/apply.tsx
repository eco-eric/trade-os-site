import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/apply")({
  head: () => ({
    meta: [
      { title: "Apply For Your Market — Trade OS" },
      { name: "description", content: "Limited slots per metro. Tell me about your company and I will reply within a day." },
      { property: "og:title", content: "Apply For Your Market — Trade OS" },
      { property: "og:description", content: "Limited slots per metro. Tell me about your company and I will reply within a day." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Apply,
});

function Apply() {
  return (
    <main>
      <div className="wrap">
          <div className="card">
            <span className="util no">Final Chapter</span>
            <h2 className="display">Apply For Your Market</h2>
            <p className="sub">Six questions. I answer every one personally.</p>
          </div>
      
          <div className="block">
            <p style={{ textAlign: "center" }}>I read these myself and reply within a day. If it's not a fit I'll say so directly — you'll have your answer in a sentence instead of a sales sequence.</p>
          </div>
      
          <div className="formbox">
            <div className="field">
              <label htmlFor="f1" className="util">Name &amp; Company</label>
              <input id="f1" type="text" autoComplete="organization" />
            </div>
            <div className="field">
              <label htmlFor="f2" className="util">City &amp; State You Serve</label>
              <input id="f2" type="text" />
            </div>
            <div className="field">
              <label htmlFor="f3" className="util">Phone</label>
              <input id="f3" type="tel" autoComplete="tel" />
            </div>
            <div className="field">
              <label htmlFor="f4" className="util">What Share Of Your Work Is Ductless Or Variable-Speed?</label>
              <select id="f4" defaultValue="Select one">
                <option>Select one</option>
                <option>It's most of what we do</option>
                <option>A good portion, and growing</option>
                <option>Some, but mostly conventional systems</option>
                <option>Almost none — I want to change that</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f5" className="util">Typical Install Ticket</label>
              <select id="f5" defaultValue="Select one">
                <option>Select one</option>
                <option>Under $8,000</option>
                <option>$8,000–15,000</option>
                <option>$15,000–30,000</option>
                <option>Over $30,000</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f6" className="util">What's Not Working Right Now?</label>
              <textarea id="f6" placeholder="Be blunt. It helps."></textarea>
            </div>
            <div style={{ textAlign: "center" }}>
              <button type="button" className="btn btn--coral">Send Application</button>
              <span className="btn-note">Wire this to your CRM and your calendar link.</span>
            </div>
          </div>
        </div>
    </main>
  );
}
