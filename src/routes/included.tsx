import { createFileRoute } from "@tanstack/react-router";
import { ChapterCard } from "@/components/trade/ChapterCard";
import { Button } from "@/components/trade/Button";
import { Band } from "@/components/trade/Band";

export const Route = createFileRoute("/included")({
  head: () => ({
    meta: [
      { title: "What's Included — Trade OS" },
      { name: "description", content: "Website and search, customer and job records, and the company brain — what you get, what it costs, and what it replaces." },
      { property: "og:title", content: "What's Included — Trade OS" },
      { property: "og:description", content: "Website and search, customer and job records, and the company brain — what you get, what it costs, and what it replaces." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Included,
});

function Included() {
  return (
    <main>
      <div className="wrap">
          <ChapterCard eyebrow={<>The Inventory</>} title={<>What's Included</>} subtitle={<>And what it costs to assemble the same thing yourself.</>} />
      
          <div className="block">
            <p>Everything below is one system, one bill, one person to call. Priced separately by seven different vendors, here's what the same coverage runs — using ordinary market rates, not inflated ones.</p>
          </div>
      
          <div className="stack">
            <div className="stack-head util">Assembled Separately</div>
            <div className="stack-body">
              <div><span>Website build, hosting &amp; ongoing edits</span><b>$300–500</b></div>
              <div><span>SEO retainer (specialty content, local)</span><b>$1,500–3,000</b></div>
              <div><span>Content writer — pages, posts, project stories</span><b>$800–1,500</b></div>
              <div><span>CRM &amp; job management software</span><b>$200–400</b></div>
              <div><span>Social posting &amp; Google Business management</span><b>$500–1,000</b></div>
              <div><span>Review &amp; follow-up automation tools</span><b>$150–300</b></div>
              <div><span>Photo/job documentation system</span><b>$100–250</b></div>
              <div><span>Part-time admin to keep it all fed</span><b>$1,500–2,500</b></div>
            </div>
            <div className="total"><span>Per Month</span><span>$5,050–9,450</span></div>
          </div>
      
          <div className="block">
            <p>And that's if all seven vendors talk to each other, which they don't. The website doesn't know about the job. The CRM doesn't know about the search. Nobody's turning last week's install into a page that ranks. You are the integration layer, on nights and weekends.</p>
          </div>
        </div>
      
        <Band variant="mint">
          <div className="wrap">
            <ChapterCard eyebrow={<>Line By Line</>} title={<>The System Itself</>} />
      
            <div className="sorter" style={{ gridTemplateColumns: "1fr" }}>
              <div className="col plain">
                <div className="col-head"><b className="display" style={{ fontSize: "15px" }}>Website &amp; Search</b></div>
                <ul>
                  <li>Site built for specialty mini split and variable-speed search, not generic HVAC</li>
                  <li>Equipment and model-number pages — the ones homeowners and techs actually search</li>
                  <li>Neighborhood and submarket pages, researched and published on a schedule</li>
                  <li>Your real jobs turned into project pages with photos</li>
                  <li>Structured so AI search engines can read and cite you correctly</li>
                  <li>Search Console reporting you can see, not a monthly PDF</li>
                </ul>
              </div>
              <div className="col plain">
                <div className="col-head"><b className="display" style={{ fontSize: "15px" }}>Customers &amp; Jobs</b></div>
                <ul>
                  <li>Every customer, job, and address in one record</li>
                  <li>Equipment, serials, and warranty history per system installed</li>
                  <li>Maintenance agreements that surface when they're due</li>
                  <li>Estimates, invoicing, and payment tied to the job</li>
                  <li>Field documentation captured from a phone, on site</li>
                  <li>Lead source tracked from first click to signed invoice</li>
                </ul>
              </div>
              <div className="col plain">
                <div className="col-head"><b className="display" style={{ fontSize: "15px" }}>The Company Brain</b></div>
                <ul>
                  <li>Every job, note, photo, and conversation, searchable in plain English</li>
                  <li>“Which 2023 installs are due for service?”</li>
                  <li>“What warranty applies to this Mitsubishi system?”</li>
                  <li>“Draft a follow-up using this customer's history.”</li>
                  <li>“Turn last week's job into a page and three posts.”</li>
                </ul>
              </div>
              <div className="col plain">
                <div className="col-head"><b className="display" style={{ fontSize: "15px" }}>People &amp; Setup</b></div>
                <ul>
                  <li>Buildout done for you — site, data, workflows, content plan</li>
                  <li>Assistant coverage for the work the software can't do alone</li>
                  <li>Direct access to me, not a support queue</li>
                  <li>Your market's slot, held while you hold it</li>
                </ul>
              </div>
            </div>
          </div>
        </Band>
      
        <div className="wrap">
          <div className="pull" style={{ marginTop: "36px" }}>Comparable coverage, assembled: $5,000–9,000 a month.<br />This is a fraction of that, in one bill.</div>
      
          <div className="block">
            <p style={{ textAlign: "center" }}>Exact investment depends on your market and what you already have in place. I'll give you the number on the call — it's one page, in writing, including what it becomes after year one. No surprises at renewal.</p>
            <div style={{ textAlign: "center" }}>
              <Button to="/pricing">See What It Costs</Button>
              <span className="btn-note">Posted publicly. No call required.</span>
            </div>
          </div>
        </div>
    </main>
  );
}
