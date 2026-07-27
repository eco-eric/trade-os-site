import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Trade OS — The Operating System For High-Ticket HVAC" },
      { name: "description", content: "Website, search rankings, CRM, jobs, and follow-up in one system. Built by a Mitsubishi Diamond Elite contractor who runs his own company on it." },
      { property: "og:title", content: "Trade OS — The Operating System For High-Ticket HVAC" },
      { property: "og:description", content: "Website, search rankings, CRM, jobs, and follow-up in one system. Built by a Mitsubishi Diamond Elite contractor who runs his own company on it." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main>
      <section className="tableau">
          <div className="wrap">
            <div className="frame frame--double tableau-box">
              <span className="util presents">For Mini Split &amp; Variable-Speed Contractors</span>
              <h1 className="display deco">The Operating System For High-Ticket HVAC</h1>
              <p className="lede">Your website, your search rankings, your customer and job records, and an AI that knows your company — one system, one bill, built by a contractor who runs his own shop on it every day.</p>
              <Link className="btn btn--coral" to="/apply">Apply For Your Market</Link>
              <span className="btn-note">This is not for every HVAC contractor. I am looking for a specific one.<br />Limited slots per metro &mdash; most cities hold fewer than five.</span>
            </div>
          </div>
        </section>
      
        <div className="wrap">
          <div className="card">
            <span className="util no">The Whole Thing</span>
            <h2 className="display">Three Systems, One Bill</h2>
            <p className="sub">Most contractors buy these from four vendors who never speak to each other.</p>
          </div>
      
          <div className="equation">
            <div className="eq-panel">
              <span className="util eq-no">Part One</span>
              <b className="display">Website<br />&amp; Search</b>
              <p>Built to win the specialty searches — ductless, variable-speed, equipment and model numbers, neighborhood by neighborhood. Published on a schedule, not once and abandoned.</p>
            </div>
            <div className="eq-plus display" aria-hidden="true">+</div>
            <div className="eq-panel">
              <span className="util eq-no">Part Two</span>
              <b className="display">Customers<br />&amp; Jobs</b>
              <p>Every customer, address, install, serial number, warranty, and maintenance agreement in one record. Estimates, invoicing, and field documentation attached to the job.</p>
            </div>
            <div className="eq-plus display" aria-hidden="true">+</div>
            <div className="eq-panel">
              <span className="util eq-no">Part Three</span>
              <b className="display">The Company<br />Brain</b>
              <p>An AI that has read every job, note, photo, and conversation in your company — and can answer questions about them in plain English.</p>
            </div>
          </div>
      
          <div className="pull">Each piece makes the others worth more.<br />That's the part you can't buy separately.</div>
      
          <div className="block">
            <p>Your website knows which jobs you actually did, so it writes about them. Your CRM knows which search brought the lead, so you can finally see what marketing is worth. The brain has read all of it, so it can tell you which 2023 installs are due for service and draft the follow-up.</p>
            <p>Assembled from separate vendors, none of that happens — and you become the integration layer, on nights and weekends.</p>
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
              <span className="util no">The Numbers</span>
              <h2 className="display">One Company. One Quarter.</h2>
              <p className="sub">My own HVAC company, running this system. Not a case study I bought.</p>
            </div>
      
            <div className="bignums">
              <div className="bignum"><b>429</b><span className="util">Clicks</span></div>
              <div className="bignum"><b>47.3K</b><span className="util">Impressions</span></div>
              <div className="bignum bignum--hero"><b>$600K</b><span className="util">Booked &amp; Sold</span></div>
            </div>
      
            <div className="chartbox">
              <div className="chart-head">
                <span className="util">Google Search Console · Truficient · Apr 25 &rarr; Jul 24, 2026</span>
              </div>
              <svg className="chart" viewBox="0 0 600 230" role="img" aria-label="Clicks and impressions rising over three months">
                <line className="grid" x1="40" y1="40" x2="580" y2="40" />
                <line className="grid" x1="40" y1="90" x2="580" y2="90" />
                <line className="grid" x1="40" y1="140" x2="580" y2="140" />
                <line className="grid" x1="40" y1="190" x2="580" y2="190" />
                <polyline className="series-imp" points="40,168 60,158 80,172 100,150 120,162 140,142 160,155 180,135 200,148 220,125 240,140 260,115 280,130 300,105 320,122 340,95 360,112 380,82 400,100 420,70 440,90 460,58 480,80 500,45 520,68 540,32 560,55 580,25" />
                <polyline className="series-clk" points="40,182 60,175 80,186 100,170 120,178 140,165 160,176 180,160 200,168 220,155 240,166 260,150 280,160 300,145 320,155 340,138 360,150 380,130 400,142 420,118 440,132 460,105 480,125 500,92 520,112 540,78 560,100 580,68" />
                <line className="axis" x1="40" y1="200" x2="580" y2="200" />
              </svg>
              <div className="chart-key">
                <span><i className="k-imp"></i>Impressions</span>
                <span><i className="k-clk"></i>Clicks</span>
              </div>
            </div>
            <p className="reel-note">Slot for the live Search Console screen recording. The curve steepens at the right edge — that's the compounding, not a seasonal bump.</p>
      
            <div className="pull" style={{ background: "var(--mustard)" }}>Higher revenue per lead.<br />And the kind of lead you actually want.</div>
      
            <div className="chartbox">
              <div className="chart-head"><span className="util">Jobs Booked From Search · Last Quarter</span></div>
              <div className="bars">
                <div className="bar-row"><span className="bar-lab">Multi-zone install</span><div className="bar b1" style={{ width: "92%" }}><b>$38,000</b></div></div>
                <div className="bar-row"><span className="bar-lab">Whole-home ductless</span><div className="bar b2" style={{ width: "85%" }}><b>$35,000</b></div></div>
                <div className="bar-row"><span className="bar-lab">[ Job three ]</span><div className="bar b3" style={{ width: "66%" }}><b>$27,000</b></div></div>
                <div className="bar-row"><span className="bar-lab">[ Job four ]</span><div className="bar b4" style={{ width: "54%" }}><b>$22,000</b></div></div>
                <div className="bar-row"><span className="bar-lab">[ Job five ]</span><div className="bar b1" style={{ width: "44%" }}><b>$18,000</b></div></div>
              </div>
              <div className="chart-foot util">Plus the rest of the quarter &mdash; roughly $600,000 contracted</div>
            </div>
            <p className="reel-note">Two of these are real jobs. Fill the rest from your own pipeline before this goes live.</p>
          </div>
        </section>
      
        <div className="wrap">
          <div className="card">
            <span className="util no">The Secret Sauce</span>
            <h2 className="display">Two Kinds Of Lead</h2>
            <p className="sub">They cost about the same to generate. They are not worth the same.</p>
          </div>
      
          <div className="leadcompare">
            <div className="lead-col lead-col--bad">
              <div className="lead-head"><span className="util">What Most HVAC Sites Chase</span></div>
              <div className="lead-fig"><b>$150–$8,000</b><span className="util">Typical Ticket</span></div>
              <ul>
                <li><b>Searched</b> “ac repair near me”</li>
                <li><b>Spent</b> four minutes deciding</li>
                <li><b>Called</b> three companies</li>
                <li><b>Comparing</b> price</li>
                <li><b>Wants</b> it fixed today, cheap</li>
                <li><b>Loyalty</b> until someone's $40 cheaper</li>
              </ul>
            </div>
            <div className="lead-col lead-col--good">
              <div className="lead-head"><span className="util">What This System Attracts</span></div>
              <div className="lead-fig"><b>$15,000–$40,000+</b><span className="util">Typical Ticket</span></div>
              <ul>
                <li><b>Searched</b> “mitsubishi hyper heat vs daikin”</li>
                <li><b>Spent</b> three weeks researching</li>
                <li><b>Called</b> one or two companies</li>
                <li><b>Comparing</b> expertise</li>
                <li><b>Wants</b> it done right, in a house they're keeping</li>
                <li><b>Loyalty</b> maintenance plan, referrals, the next zone</li>
              </ul>
            </div>
          </div>
      
          <div className="block" style={{ marginTop: "26px" }}>
            <p><b>This is the whole idea.</b> The content attracts the second customer. The system captures them, tracks where they came from, and follows up without you remembering to. Then it turns the finished job into the next page that attracts the next one.</p>
            <p>Marketing that brings the wrong customer, or a CRM with nothing feeding it, each get you halfway. Together they compound. That's the part you cannot assemble from four vendors.</p>
          </div>
      
          <svg className="orn" viewBox="0 0 132 20" aria-hidden="true">
            <path d="M8 10 Q16 2 24 10 T40 10" />
            <circle cx="52" cy="10" r="3" />
            <line x1="62" y1="10" x2="70" y2="10" />
            <circle cx="80" cy="10" r="3" />
            <path d="M92 10 Q100 2 108 10 T124 10" />
          </svg>
        </div>
      
        <div className="wrap">
          <div className="card">
            <span className="util no">Important</span>
            <h2 className="display">Built For One Niche, Deliberately</h2>
            <p className="sub">It is very good at one thing and useless at everything else.</p>
          </div>
      
          <div className="block">
            <p>I install mini splits, ductless, and variable-speed systems. Every page this system publishes is written for that customer — the homeowner comparing Mitsubishi against Daikin, asking about Manual J, planning a five-figure project in a house they intend to keep.</p>
            <p>That's a genuinely profitable niche. High ticket, short sales cycle, and self-qualifying, because nobody researches mini splits by accident. It's also underserved in search, which is why a small company like mine could get in front of it inside a year.</p>
            <p><b>But if you win work by being the low bid on a 14 SEER changeout, this won't do anything for you.</b> That customer isn't searching for what this ranks for. If that's the company you're building, we're not your company — and I'd rather say it now than take your money for four months.</p>
      
            <details style={{ marginTop: "22px" }}>
              <summary>The longer version of who I'm looking for<span></span></summary>
              <div className="answer">
                <p style={{ marginTop: "0" }}><b>We're not an agency</b> — though let's be clear, there is a monthly. Anyone telling you search is a one-time cost is lying to you. Content gets researched, written, reviewed, and published month after month or the rankings go backward. That work is most of what you're paying for and it never stops. The difference is who's doing it: not an account manager who's never seen a line set, but a contractor still running this on his own company.</p>
                <p><b>What I won't promise you.</b> No emergency dispatch. No after-hours lead flow. No volume of $79 service calls. That's a real business, it's just not this one, and pretending otherwise would waste your year.</p>
                <p><b>On timing.</b> Judge this at six months, not thirty days. My own site had a ten-year-old domain behind it and still took longer than that to compound. Anyone promising you page one in ninety days is either lying or about to do something you'll pay for later.</p>
                <p><b>On answering the phone.</b> This goes in the agreement plainly: if leads sit unanswered, we end it. Not as a threat — unworked leads make the system look like it failed, and I'm building this on numbers that have to stay honest.</p>
                <p style={{ marginBottom: "0" }}><b>Why the slots are limited.</b> Each metro holds a small number, sized to the market — in most cities fewer than five. Two contractors in one city competing for the same searches means I'm working against myself. Leads are never resold, never shared, never sent to two people. That only holds if the number stays small.</p>
              </div>
            </details>
          </div>
        </div>
      
        <div className="wrap">
          <div className="reel">
            <div className="reel-screen">
              <div className="play" aria-hidden="true"></div>
              <div className="slate">
                <b>Reel One — Who This Is And Isn't For</b>
                <span className="util runtime">Runtime 1:30</span>
              </div>
            </div>
            <div className="reel-strip util">Embed: the lead video</div>
          </div>
          <p className="reel-note">Thumbnail: Eric on camera, plain text overlay — “If you win on price, this isn't for you.”</p>
      
          <div className="card">
            <span className="util no">In Brief</span>
            <h2 className="display">The Shorts</h2>
            <p className="sub">Two minutes each. Watch whichever applies to you.</p>
          </div>
          <p className="pan-hint util">&larr; Slide to pan across &rarr;</p>
        </div>
      
        <div className="pan">
          <article className="short">
            <div className="short-screen"><span className="label">Search Is<br />Changing</span><div className="play short-play"></div></div>
            <div className="short-cap">Asking three AIs for a Dallas mini split contractor — live, logged out.</div>
          </article>
          <article className="short">
            <div className="short-screen"><span className="label">The<br />$38,000<br />Job</span><div className="play short-play"></div></div>
            <div className="short-cap">One search, one page, one install. Start to invoice.</div>
          </article>
          <article className="short">
            <div className="short-screen"><span className="label">Inside<br />Search<br />Console</span><div className="play short-play"></div></div>
            <div className="short-cap">My real account. Sorted live. Nothing prepared.</div>
          </article>
          <article className="short">
            <div className="short-screen"><span className="label">Why<br />Specialty<br />Wins</span><div className="play short-play"></div></div>
            <div className="short-cap">Why ranking for “mini split” beats ranking for “AC repair.”</div>
          </article>
          <article className="short">
            <div className="short-screen"><span className="label">The<br />Company<br />Brain</span><div className="play short-play"></div></div>
            <div className="short-cap">Asking my own system questions about my own jobs.</div>
          </article>
        </div>
      
        <div className="closing">
          <span className="util">If You're Still Reading</span>
          <h2 className="display deco-sm" style={{ marginTop: "14px" }}>Markets Fill Once, Then They're Closed</h2>
          <p className="block" style={{ fontStyle: "italic" }}>A short application first. If it's not a fit, I'll tell you in a sentence and we'll both keep our afternoon.</p>
          <Link className="btn btn--coral" to="/apply">Apply For Your Market</Link>
        </div>
    </main>
  );
}
