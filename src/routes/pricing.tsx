import { createFileRoute } from "@tanstack/react-router";
import { ChapterCard } from "@/components/trade/ChapterCard";
import { Ornament } from "@/components/trade/Ornament";
import { Button } from "@/components/trade/Button";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "What It Costs — Trade OS" },
      {
        name: "description",
        content:
          "Pricing posted publicly. Founding rate for the first ten partners, standard rate after — setup, monthly, and the year-two number, all in writing.",
      },
      { property: "og:title", content: "What It Costs — Trade OS" },
      {
        property: "og:description",
        content:
          "Pricing posted publicly. Founding rate for the first ten partners, standard rate after — setup, monthly, and the year-two number, all in writing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Pricing,
});

function Pricing() {
  return (
    <main>
      <div className="wrap">
        <ChapterCard
          eyebrow={<>No Games</>}
          title={<>What It Costs</>}
          subtitle={<>Posted publicly, because you shouldn't have to sit through a call to find out.</>}
        />

        <div className="block">
          <p>
            My time is precious. So is yours. You shouldn't have to book a call and sit through a discovery process to
            learn a number, and I shouldn't spend twenty minutes with someone this was never going to work for.
          </p>
          <p>So here it is.</p>
        </div>

        <div className="pricecard">
          <div className="price-head">
            <span className="util">First Ten Partners</span>
            <b className="display">Founding Rate</b>
          </div>
          <div className="price-body">
            <div className="price-line">
              <span>Setup &amp; onboarding</span>
              <b>
                $2,000<i>includes your first month</i>
              </b>
            </div>
            <div className="price-line">
              <span>Months two through twelve</span>
              <b>
                $1,200<i>per month · introductory</i>
              </b>
            </div>
            <div className="price-line">
              <span>Month thirteen onward</span>
              <b>
                $2,400<i>per month · locked for good</i>
              </b>
            </div>
          </div>
          <div className="price-foot">
            <p>
              You don't start paying monthly until the system is live and running. The first month is on me — I'm not
              charging you for something that isn't working yet.
            </p>
            <p>
              All three numbers go into your agreement before you sign, including the year-two rate. There is no renewal
              surprise. Month to month after setup, no term contract, no early termination fee.
            </p>
          </div>
        </div>

        <div className="pricecard pricecard--muted">
          <div className="price-head">
            <span className="util">Once Founding Slots Are Gone</span>
            <b className="display">Standard Rate</b>
          </div>
          <div className="price-body">
            <div className="price-line">
              <span>Setup &amp; onboarding</span>
              <b>
                $2,000<i>includes your first month</i>
              </b>
            </div>
            <div className="price-line">
              <span>Months two through twelve</span>
              <b>
                $2,000<i>per month · introductory</i>
              </b>
            </div>
            <div className="price-line">
              <span>Month thirteen onward</span>
              <b>
                $3,500<i>per month</i>
              </b>
            </div>
          </div>
          <div className="price-foot">
            <p>
              This is what the price becomes when the founding spots are filled. If you're reading this while any
              remain, the founding rate is the one available to you — and it stays yours permanently.
            </p>
          </div>
        </div>

        <ChapterCard eyebrow={<>The Obvious Question</>} title={<>Why It Goes Up At Month Thirteen</>} />

        <div className="block">
          <p>Because I'd rather prove it to you first.</p>
          <p>
            The introductory rate is me deliberately taking less while you find out whether this works. Search doesn't
            compound in ninety days. Year one is the part where you're paying and waiting, and I don't think you should
            pay full freight for a system that hasn't produced yet.
          </p>
          <p>
            By month thirteen you'll know. You'll have a year of Search Console data, a lead source on every job, and
            the ability to answer a question most contractors can't: what did my marketing actually produce. If the
            answer is nothing, the price increase is irrelevant because you'll have left — and you can, it's month to
            month.
          </p>
          <p>
            <b>And plainly: the SEO alone is worth more than $3,000 a month.</b> Specialty content, researched and
            published on a schedule, is what agencies charge $1,500 to $3,000 for by itself — with no CRM, no job
            tracking, no assistant, and no ability to show you what it earned. I'm not pretending the full rate is a
            bargain I invented. It's below market for the pieces, and well below what assembling them separately costs.
          </p>
          <p>
            Every partner who signs at the founding rate keeps the founding step-up. When standard pricing goes to
            $3,500, yours does not.
          </p>
        </div>

        <div className="pull">
          Assembled separately: $5,000–9,000 a month.
          <br />
          Even at the full rate, this is a fraction of that.
        </div>

        <ChapterCard eyebrow={<>Included &amp; Not Included</>} title={<>Where The Lines Are</>} />

        <div className="sorter">
          <div className="col yes">
            <div className="col-head">
              <span className="util">In The Monthly</span>
            </div>
            <ul>
              <li>The full system — website, search, CRM, jobs, company brain</li>
              <li>Content researched, written, and published on a schedule</li>
              <li>Assistant coverage — real people, not just software</li>
              <li>Your market's slot</li>
              <li>Direct access to me</li>
            </ul>
          </div>
          <div className="col no">
            <div className="col-head">
              <span className="util">Not In The Monthly</span>
            </div>
            <ul>
              <li>Paid ad management — offered separately, on purpose</li>
              <li>Ad spend itself, which goes to Google, not to me</li>
              <li>Equipment, licensing, and anything not software or marketing</li>
            </ul>
          </div>
        </div>

        <div className="block" style={{ marginTop: "24px" }}>
          <p>
            <b>On paid ads.</b> They're deliberately not bundled. Not everyone needs them, plenty of shops shouldn't run
            them at all, and I'm not going to charge every partner for something half of them won't use. If you want it,
            we'll price it on its own.
          </p>
        </div>

        <Ornament />

        <ChapterCard eyebrow={<>Since We're Being Direct</>} title={<>How I Sell</>} />

        <div className="block">
          <p>
            I don't do hard sells. I've built my business presenting people an honest offer with a few options and
            letting them decide. I don't win them all. There are companies out there with better sales processes than
            mine and I'm genuinely fine with that.
          </p>
          <p>
            What that means for you: no artificial deadline, no discount that appears if you hesitate, nobody chasing
            you. If you want in and it's a fit, we start. If not, no hard feelings.
          </p>
          <p>
            I thought about franchising this. I decided I didn't want to put in that kind of effort — and honestly,
            franchising would have made it worse for everyone. Territory fees, royalties, brand rules, a manual telling
            you how to answer your phone. That's not what I built. I built a system that works, and I'd rather hand it
            to people who can use it than build an empire on top of it.
          </p>
        </div>

        <ChapterCard eyebrow={<>Know Your Lane</>} title={<>Built For The Smaller Operator</>} />

        <div className="block">
          <p>
            This is for the shop that can win on solid search and maybe some paid advertising. One to fifteen people. An
            owner who's still in it — quoting jobs, answering the phone, occasionally on a roof.
          </p>
          <p>
            <b>If you're a large company, this isn't for you.</b> If you've got a call center, a marketing director, a
            six-figure ad budget, and a ServiceTitan implementation with a full-time admin, you don't need what I'm
            offering and I'd be a downgrade. That's a real business and there are vendors built for it. I'm not one of
            them.
          </p>
          <p>
            I know what lane I'm in. Small, specialty, high-ticket, search-driven. That's the whole thing.
          </p>
          <div style={{ textAlign: "center" }}>
            <Button to="/apply" variant="coral">
              Apply For Your Market
            </Button>
          </div>
          <p style={{ textAlign: "center", fontStyle: "italic", marginTop: "14px" }}>
            If your market's open and you know it's a fit, apply. If you have a question first, ask it in the form and
            I'll answer it there.
          </p>
        </div>
      </div>
    </main>
  );
}
