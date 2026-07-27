import { createFileRoute, Link } from "@tanstack/react-router";
import { ChapterCard } from "@/components/trade/ChapterCard";
import { Ornament } from "@/components/trade/Ornament";
import { Button } from "@/components/trade/Button";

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
          <ChapterCard eyebrow={<>Please Read Carefully</>} title={<>Who This Is For</>} subtitle={<>And, just as importantly, who it isn't.</>} />
      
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
      
          <Ornament />
      
          <ChapterCard eyebrow={<>Appendix</>} title={<>Questions I Get</>} />
      
          <div className="faq">
            <details>
              <summary>How is this different from ServiceTitan or Housecall Pro?<span></span></summary>
              <div className="answer">Those manage jobs. This is job management plus your website, your search rankings, your content, and an assistant that knows your company — one system, one bill, run by someone who does what you do for a living.</div>
            </details>
            <details>
              <summary>What does it cost?<span></span></summary>
              <div className="answer">
                It's posted publicly — see{" "}
                <Link to="/pricing" style={{ color: "var(--coral-ink)" }}>
                  What It Costs
                </Link>
                . Buildout, monthly, and the year-two rate are all listed, and all three go into your agreement in
                writing before you sign.
              </div>
            </details>
            <details>
              <summary>Will you sell this to my competitor?<span></span></summary>
              <div className="answer">No. Right now it's one contractor per metro. Metros over a million people may open a second slot, decided case by case. Not today. Right now it's one contractor per metro, and I'd rather be straight with you than sell you a promise I can't keep: eventually most markets will hold more than one. Every market has a cap and I won't know yours until I've worked it. What I can tell you is that being first in search compounds — a year of rankings, project pages, and reviews is very hard for a later entrant to catch. Current availability is posted on the home page. Leads are never resold, never shared, and never sent to two contractors.</div>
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
            <Button to="/apply" variant="coral">Apply For Your Market</Button>
          </div>
        </div>
    </main>
  );
}
