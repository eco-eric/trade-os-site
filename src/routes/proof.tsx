import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/proof")({
  head: () => ({
    meta: [
      { title: "The Proof — Trade OS" },
      { name: "description", content: "Real Search Console numbers, booked jobs, and quarterly revenue from one HVAC company running Trade OS." },
      { property: "og:title", content: "The Proof — Trade OS" },
      { property: "og:description", content: "Real Search Console numbers, booked jobs, and quarterly revenue from one HVAC company running Trade OS." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Proof,
});

function Proof() {
  return (
    <main>
      <div className="wrap">
          <div className="card">
            <span className="util no">Exhibit Room</span>
            <h2 className="display">The Proof</h2>
            <p className="sub">One live HVAC company. Three months. No projections.</p>
          </div>
      
          <div className="exhibits">
            <div className="exhibit wide">
              <span className="util tag">The Only Number That Matters</span>
              <span className="fig">~$1,400</span>
              <p>Of booked and sold work per click. 429 clicks. Roughly $600,000 contracted.</p>
            </div>
            <div className="exhibit">
              <span className="util tag">Clicks</span>
              <span className="fig">429</span>
              <p>Three months, ending July 2026.</p>
            </div>
            <div className="exhibit">
              <span className="util tag">Impressions</span>
              <span className="fig">47.3K</span>
              <p>Curve still climbing at the right edge.</p>
            </div>
            <div className="exhibit">
              <span className="util tag">Specialty Terms</span>
              <span className="fig">No. 1</span>
              <p>“Mitsubishi mini split diamond contractor near me.”</p>
            </div>
          </div>
      
          <div className="reel">
            <div className="reel-screen">
              <div className="play" aria-hidden="true"></div>
              <div className="slate">
                <b>Reel Two — Inside My Search Console</b>
                <span className="util runtime">Runtime 4:00</span>
              </div>
            </div>
            <div className="reel-strip util">Embed: unedited screen recording</div>
          </div>
          <p className="reel-note">Live in the account. Change the dates, sort the columns, filter the queries. This is the one that can't be faked.</p>
      
          <div className="block">
            <p><b>A note on the CTR.</b> You'll see 0.9% on that screen and it looks low. It is low, on purpose. Most of those impressions are neighborhood and equipment queries sitting on page two — pages Google has already decided are relevant and hasn't promoted yet. That's not a weakness. That's next quarter, already queued up.</p>
            <p>I'd rather rank first for the thirty people this month who are typing the exact system I install than tenth for ten thousand people looking for a $79 service call.</p>
          </div>
      
          <svg className="orn" viewBox="0 0 132 20" aria-hidden="true">
            <path d="M8 10 Q16 2 24 10 T40 10" />
            <circle cx="52" cy="10" r="3" />
            <line x1="62" y1="10" x2="70" y2="10" />
            <circle cx="80" cy="10" r="3" />
            <path d="M92 10 Q100 2 108 10 T124 10" />
          </svg>
        </div>
      
        <section className="band band--cream">
          <div className="wrap">
            <div className="card">
              <span className="util no">Case File</span>
              <h2 className="display">One Click, Followed All The Way</h2>
              <p className="sub">Search to signed invoice, with nothing left out.</p>
            </div>
      
            <div className="dossier">
              <div className="dossier-head">
                <span className="util">Case File No. 01</span>
                <b>[ $38,000 Multi-Zone Install ]</b>
              </div>
              <div className="chain">
                <div><b>The Search</b>[ exact query from Search Console ]</div>
                <div><b>The Page</b>[ which page they landed on, and why it ranked ]</div>
                <div><b>The Lead</b>[ CRM record, timestamped, source attached ]</div>
                <div><b>The Job</b>[ equipment, zones, scope ]</div>
                <div><b>The Invoice</b>[ contracted amount ]</div>
                <div><b>Since Then</b>[ follow-on work, referrals, add-on zones ]</div>
              </div>
              <div style={{ padding: "0 16px 16px" }}>
                <div className="photo-slot util">[ Job photo from the field ]</div>
              </div>
            </div>
      
            <div className="dossier">
              <div className="dossier-head">
                <span className="util">Case File No. 02</span>
                <b>[ Second Job — $35,000+ ]</b>
              </div>
              <div className="chain">
                <div><b>The Search</b>[ query ]</div>
                <div><b>The Page</b>[ landing page ]</div>
                <div><b>The Lead</b>[ CRM record ]</div>
                <div><b>The Invoice</b>[ amount ]</div>
                <div><b>Since Then</b>[ what it turned into ]</div>
              </div>
              <div style={{ padding: "0 16px 16px" }}>
                <div className="photo-slot util">[ Job photo from the field ]</div>
              </div>
            </div>
      
            <div className="block">
              <p>Notice what produced those records. The proof of the marketing was generated by the software. Most contractors can't tell you where a single job came from — that's not a knock, there's just no system tracking it. Being able to answer that question is the product.</p>
            </div>
          </div>
        </section>
      
        <div className="wrap">
          <div className="card">
            <span className="util no">Newer Evidence</span>
            <h2 className="display">What The AI Says About You</h2>
            <p className="sub">A growing number of your customers ask a machine first.</p>
          </div>
      
          <div className="reel">
            <div className="reel-screen">
              <div className="play" aria-hidden="true"></div>
              <div className="slate">
                <b>Reel Three — Asking Three AIs, Logged Out</b>
                <span className="util runtime">Runtime 3:00</span>
              </div>
            </div>
            <div className="reel-strip util">Embed: ChatGPT · Gemini · Perplexity, same question</div>
          </div>
          <p className="reel-note">Recorded in a private window, signed out, from a Dallas connection. Also run from out of state, as someone shopping for a parent.</p>
      
          <div className="block">
            <p>Asked for a Dallas mini split recommendation, ChatGPT returns my company and describes it as a Mitsubishi Diamond Contractor focused on ductless systems. It's reading that off my site.</p>
            <p>It also gets it slightly wrong — I'm Diamond <i>Elite</i>, and it didn't say so, because my own pages didn't make that easy enough to find. That's the whole point. These systems repeat whatever they can parse about you, and right now most contractor sites give them almost nothing to work with.</p>
            <p>I'll run this query live for your city on our call. Some contractors don't come back at all. Some hear a competitor described better than they are.</p>
            <p style={{ fontStyle: "italic" }}>Fair warning: these answers vary by user and change week to week. Nobody can guarantee you a citation. What you can control is whether there's anything worth citing.</p>
            <div style={{ textAlign: "center" }}><Link className="btn" to="/included">What's Actually Included</Link></div>
          </div>
        </div>
    </main>
  );
}
