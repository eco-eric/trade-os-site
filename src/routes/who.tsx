import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/who")({
  head: () => ({
    meta: [
      { title: "Who It's For — Trade OS" },
      { name: "description", content: "Built for mini split, ductless, and variable-speed contractors. If you win work as the low bid, this is not for you." },
      { property: "og:title", content: "Who It's For — Trade OS" },
      { property: "og:description", content: "Built for mini split, ductless, and variable-speed contractors. If you win work as the low bid, this is not for you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Who,
});

function Who() {
  return (
    <main>
      <div className="wrap">
          <div className="card">
            <span className="util no">Please Read Carefully</span>
            <h2 className="display">Who This Is For</h2>
            <p className="sub">And, just as importantly, who it isn't.</p>
          </div>
      
          <div className="block">
            <p>This isn't false scarcity. It's that I only know how to do one thing well, and I'd rather do it for ten contractors who want the same customer I want than thirty who don't.</p>
            <p>The system attracts a particular homeowner: someone researching ductless and variable-speed equipment, comparing Mitsubishi against Daikin, planning a real project, and willing to pay for it done right. That's who my content is written for and that's who shows up.</p>
            <p>If that's your customer, we'll get along. If it isn't, this will frustrate you and I'll have wasted your money.</p>
          </div>
      
          <div className="sorter">
            <div className="col yes">
              <div className="col-head"><span className="util">This Is For You If</span></div>
              <ul>
                <li>Mini splits, ductless, and variable-speed are the work you want more of</li>
                <li>You're a dealer for a premium line, or working toward it</li>
                <li>Your average install ticket is five figures</li>
                <li>You'd rather do twenty good projects than two hundred service calls</li>
                <li>You know your website isn't producing and you're done pretending otherwise</li>
                <li>You'll answer a lead the same day, every time</li>
              </ul>
            </div>
            <div className="col no">
              <div className="col-head"><span className="util">This Is Not For You If</span></div>
              <ul>
                <li>You win work by being the low bid on a 14 SEER changeout</li>
                <li>Volume service calls are the plan and installs are the exception</li>
                <li>You want emergency dispatch and after-hours lead flow — I don't do that</li>
                <li>You want to buy leads by the piece with no system underneath</li>
                <li>You expect results in thirty days</li>
                <li>Leads sit in an inbox over the weekend</li>
              </ul>
            </div>
          </div>
      
          <div className="block" style={{ marginTop: "30px" }}>
            <p><b>On timing.</b> I'll tell you six months before you should judge this. It took my own site longer than that to compound, and I had a ten-year-old domain with history behind it. Anyone promising you page one in ninety days is either lying or about to do something you'll pay for later.</p>
            <p><b>On answering the phone.</b> This is in the agreement, plainly: if leads go unanswered, we end it. Not as a threat — it's that unworked leads make the numbers look like the system failed, and I'm building this on numbers.</p>
          </div>
      
          <svg className="orn" viewBox="0 0 132 20" aria-hidden="true">
            <path d="M8 10 Q16 2 24 10 T40 10" />
            <circle cx="52" cy="10" r="3" />
            <line x1="62" y1="10" x2="70" y2="10" />
            <circle cx="80" cy="10" r="3" />
            <path d="M92 10 Q100 2 108 10 T124 10" />
          </svg>
      
          <div className="card">
            <span className="util no">Appendix</span>
            <h2 className="display">Questions I Get</h2>
          </div>
      
          <div className="faq">
            <details>
              <summary>How is this different from ServiceTitan or Housecall Pro?<span></span></summary>
              <div className="answer">Those manage jobs. This is job management plus your website, your search rankings, your content, and an assistant that knows your company — one system, one bill, run by someone who does what you do for a living.</div>
            </details>
            <details>
              <summary>What does it cost?<span></span></summary>
              <div className="answer">There's a buildout fee and a monthly. Both go on one page in writing before you sign, including the rate after year one. I give you the number on the call, once I know your market and what you already have — quoting blind helps neither of us.</div>
            </details>
            <details>
              <summary>Will you sell this to my competitor?<span></span></summary>
              <div className="answer">Each market holds a limited number of slots, sized to the market — in most cities, fewer than five. When they're filled, it's closed. Leads are never resold, never shared, and never sent to two contractors.</div>
            </details>
            <details>
              <summary>Who owns the website and the data?<span></span></summary>
              <div className="answer">Your content, your customer data, and your domain are yours. You can export your data whenever you want.</div>
            </details>
            <details>
              <summary>How long before I see anything?<span></span></summary>
              <div className="answer">Judge it at six months. You'll see movement in Search Console well before that, and you'll have the reporting to watch it happen yourself.</div>
            </details>
            <details>
              <summary>What if it doesn't work for me?<span></span></summary>
              <div className="answer">Month to month after buildout. An unhappy partner is worse for me than no partner at all.</div>
            </details>
          </div>
      
          <div className="block" style={{ marginTop: "26px", textAlign: "center" }}>
            <Link className="btn btn--coral" to="/apply">Apply For Your Market</Link>
          </div>
        </div>
    </main>
  );
}
