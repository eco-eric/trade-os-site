import { createFileRoute, Link } from "@tanstack/react-router";
import { LEGAL_ADDRESS, LEGAL_DATE, LEGAL_EMAIL } from "@/lib/legal";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of service · Trade OS" },
      {
        name: "description",
        content:
          "The agreement between your company and EcoSource IQ LLC for using Trade OS, Bach and Trade OS Connect.",
      },
      { property: "og:title", content: "Terms of service · Trade OS" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <main>
      <div className="wrap">
        <div className="page-head">
          <span className="mono kick">The fine print</span>
          <h1>Terms of service</h1>
          <p>Effective {LEGAL_DATE}</p>
        </div>

        <div className="legal">
          <p>
            These terms are an agreement between the company that signs up (“Customer”, “you”) and
            EcoSource IQ LLC (“EcoSource IQ”, “we”, “us”), the maker of Trade OS. They cover the
            Trade OS app, Bach, Trade OS Connect and trade-os.pro (together, the “Service”).
          </p>
          <p>
            <b>The short version.</b> Your records are yours. You decide who on your team gets in.
            Bach can make mistakes, so a person checks its work. You follow the law when you call,
            text, record and bill your customers. You can leave any time and take your records with
            you. This summary is here to help; the sections below are the agreement.
          </p>

          <h3>1. Agreeing to these terms</h3>
          <p>
            Your company agrees to these terms when its owner checks the box that says so in the
            app, or agrees in writing. That person must be at least 18 and allowed to sign for the
            company. We record the version, the date and time, and the email of the person who
            agreed. If you don’t agree, don’t use the Service.
          </p>
          <p>
            If you and EcoSource IQ sign a separate written agreement, that agreement wins where the
            two conflict.
          </p>

          <h3>2. Beta</h3>
          <p>
            Trade OS is in beta. Features may change, break or go away, and some are labeled “coming
            soon” or “beta” in the app. Keep your own copy of anything your business can’t run
            without. We may use the feedback you send us to improve the Service without owing you
            anything for it. We won’t use your company’s name, logo or words in marketing unless you
            say yes.
          </p>

          <h3>3. Your account and your team</h3>
          <ul>
            <li>
              You choose who joins your company and what role each person has. What a person can see
              and do depends on that role, so keep roles current and remove people when they leave.
            </li>
            <li>
              You are responsible for what your people do in the Service and for making sure they
              follow these terms.
            </li>
            <li>
              Each person needs their own sign-in. Keep passwords private, and tell us right away at{" "}
              <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a> if you think someone got in who
              shouldn’t have.
            </li>
            <li>The Service is for businesses. It is not for anyone under 16.</li>
          </ul>

          <h3>4. Your records</h3>
          <p>
            Customer lists, jobs, estimates, photos, messages, recordings and everything else your
            team puts into the Service (“Customer Data”) belong to you. You give us permission to
            store, copy, send and process Customer Data only to run, secure, fix and support the
            Service, and as the law requires. We don’t sell it, and we don’t use it to train our own
            AI models.
          </p>
          <p>
            You are responsible for having the right to put Customer Data into the Service,
            including your customers’ names, addresses, photos and messages. Don’t store Social
            Security numbers, full card or bank numbers, or medical records in it.
          </p>

          <h3>5. Personal information we handle for you</h3>
          <p>
            For personal information in Customer Data, your company decides how and why it is used,
            and we process it for you. You instruct us to collect, store, organize, use, send and
            delete the contact, job, crew, message and file information you put in the Service, as
            needed to run the features you use. We do that while you use the Service, and afterward
            only to return or delete it or as the law requires. Our{" "}
            <Link to="/privacy">privacy policy</Link> has more detail. We will:
          </p>
          <ul>
            <li>follow your written instructions, and tell you if we can’t follow one</li>
            <li>
              {" "}
              require everyone who handles it to keep it confidential, and limit access to people
              who need it
            </li>
            <li>use reasonable security measures</li>
            <li>
              use other companies to process it only under written terms that hold them to the same
              duties we have for it
            </li>
            <li>
              help you answer privacy requests and do the security and data protection reviews the
              law requires. When you reasonably ask, we give you the information that shows we
              follow this section, and we cooperate with a reasonable assessment or give you an
              independent one
            </li>
            <li>
              tell you without unreasonable delay after we discover unauthorized access to your
              Customer Data, and immediately when the law requires it, with the facts you need to
              meet your own notice duties
            </li>
            <li>
              return or delete it as you direct when you leave, unless the law requires us to keep
              it. If you don’t tell us, the timing in section 14 applies
            </li>
          </ul>
          <p>
            For this personal information, this section wins over anything else in these terms that
            conflicts with it.
          </p>

          <h3>6. Bach and other AI features</h3>
          <ul>
            <li>
              <b>Bach is software, not a person.</b> It can be wrong, leave things out or sound sure
              when it shouldn’t. Check anything that matters before you act on it, such as equipment
              sizing, wiring, gas, refrigerant, code, prices, taxes and legal questions.
            </li>
            <li>
              <b>You are the professional.</b> Tech help and other answers don’t replace a licensed
              person’s judgment, the manufacturer’s instructions, local code or safe work practices.
            </li>
            <li>
              <b>Approvals are yours.</b> When someone on your team approves something Bach
              suggested, or turns on something that runs on its own, your company is responsible for
              it as if a person had done it.
            </li>
            <li>
              Don’t use AI features to make a final decision about hiring, firing, pay or discipline
              without a person deciding, or to break the law.
            </li>
          </ul>

          <h3>7. Bach conversations and records requests</h3>
          <ul>
            <li>
              <b>Ownership.</b> Between your company and EcoSource IQ, Bach conversations by your
              people are your company’s business records. They are stored.
            </li>
            <li>
              <b>Who can see them.</b> The privacy policy says who at your company can open them.
              Where the Service marks a conversation as private, it isn’t shown to owners, admins or
              other users, and you agree not to try to get around that.
            </li>
            <li>
              <b>Requests.</b> An owner may ask us in writing for specific private conversations.
              The request must name the person, the dates, the subject and the reason. We may ask
              for more information, narrow the request, or decline it if it looks unlawful,
              retaliatory or broader than needed. We will provide what the law requires.
            </li>
            <li>
              <b>Legal process.</b> We may keep and hand over conversations when the law requires
              it. Where the law allows and it’s practical, we tell you first.
            </li>
            <li>
              <b>Telling your people.</b> You are responsible for telling your people that Bach
              conversations are stored and may be handed over as described here, for getting any
              consent the law requires, and for following employment and privacy laws. You won’t use
              a conversation to retaliate against someone for something the law protects.
            </li>
            <li>
              <b>Keeping records.</b> If you expect a legal claim, tell us promptly in writing which
              records to keep.
            </li>
          </ul>

          <h3>8. Calls, texts, email and recordings</h3>
          <p>
            If you use the Service to contact people or record calls, you choose who is contacted,
            what is said and which settings are on, and you are responsible for that. You agree to:
          </p>
          <ul>
            <li>
              get the consent the law requires before you call, text or email someone, including
              written consent for marketing texts and for automated or AI voice calls where it’s
              required, and keep proof of it
            </li>
            <li>
              {" "}
              honor every request to stop, follow do-not-call and calling-hour rules, and never send
              spam
            </li>
            <li>
              give any notice and get any consent required before you record or transcribe a call.
              Some states require everyone on the call to agree
            </li>
            <li>give phone carriers true information when you register a number</li>
          </ul>
          <p>
            <b>Don’t rely on the Service to call 911.</b> It isn’t a replacement for a regular
            phone. In an emergency, use your cell phone or a landline.
          </p>

          <h3>9. Money, time and tax records</h3>
          <p>
            You are responsible for your prices, estimates, invoices, sales tax, payroll, wage and
            hour rules, and for what you promise your own customers. Timesheets, reports and totals
            in the Service are tools, so check them before you pay people or file anything. We are
            not a party to any deal between you and your customers, suppliers or crew.
          </p>

          <h3>10. Connected apps and other companies’ services</h3>
          <p>
            WorkEdge Pro, OttoPay, RhoeFlow and Signpost have their own records, and their own terms
            and privacy policies where they are posted. Those terms apply when you use those apps.
            If you connect another company’s service, such as Google, a supplier’s website or a
            payment processor, you let us exchange information with it for you, and its terms apply
            to what it does. If you save a login for Bach to use on a website, you confirm that
            you’re allowed to share and use it that way. We aren’t responsible for services we don’t
            run.
          </p>

          <h3>11. Price and payment</h3>
          <ul>
            <li>
              We don’t charge you until you have agreed to a price, either on the plan you pick in
              the app or in writing. What the plan includes, any extra charges, and any refund or
              guarantee are the ones shown to you at that time.
            </li>
            <li>
              Unless the plan says otherwise, paid plans are billed ahead each month and renew each
              month until you cancel. There is no long-term contract. If you cancel, we don’t charge
              for the next month, and you keep access until the end of the billing period you
              already paid for.
            </li>
            <li>
              Prices don’t include taxes. We give at least 30 days’ notice by email before a price
              increase takes effect.
            </li>
            <li>
              If a payment fails, we tell you and give you at least 10 days to fix it before we
              suspend or close the account for it.
            </li>
            <li>
              Except for a guarantee shown on your plan or where the law requires it, payments
              aren’t refundable.
            </li>
          </ul>

          <h3>12. What’s not allowed</h3>
          <p>Don’t use the Service to:</p>
          <ul>
            <li>break the law, or harass, threaten, deceive or discriminate against anyone</li>
            <li>get into another company’s records, or test or get around our security</li>
            <li>upload malware, or overload or disrupt the Service</li>
            <li>copy, resell or reverse-engineer it, or use it to build a competing product</li>
            <li>store or share content you have no right to use</li>
          </ul>

          <h3>13. Our property</h3>
          <p>
            EcoSource IQ owns the Service, including its software, design and names. We give you
            permission to use it for your own business while these terms are in effect. Nothing else
            is transferred to you.
          </p>

          <h3>14. Leaving, suspension and your data</h3>
          <ul>
            <li>
              <b>You can leave any time</b> by canceling in the app, where offered, or by emailing{" "}
              <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
            </li>
            <li>
              <b>We can suspend or close an account</b> that breaks these terms, is still unpaid
              after the notice in section 11, or puts the Service or other people at risk. We give
              notice first when we reasonably can. We may also end the beta or the Service with at
              least 30 days’ notice.
            </li>
            <li>
              <b>Take your records with you.</b> Owners and admins can download company records in
              Settings, which lists what each download includes. Each connected app has its own
              download. For 30 days after the account closes, an owner can email us for a copy of
              the records we still hold, unless the law stops us from giving it.
            </li>
            <li>
              <b>Then we delete it.</b> We delete Customer Data within 90 days after those 30 days
              end. Copies in backups can last up to 90 days more. We may keep what the law requires,
              and our own account, billing, dispute and security records.
            </li>
          </ul>
          <p>
            Sections 4, 7, 9, 11 (for amounts owed) and 13 through 19 continue after you leave.
            Section 5 continues for as long as we hold personal information for you.
          </p>

          <h3>15. No warranties</h3>
          <p>
            The Service is provided “as is” and “as available”. To the fullest extent the law
            allows, we disclaim all warranties, express or implied, including merchantability,
            fitness for a particular purpose, accuracy and non-infringement. We don’t promise that
            the Service or Bach will be error-free, uninterrupted or right for a particular job, or
            that data will never be lost.
          </p>

          <h3>16. Limit of liability</h3>
          <p>
            To the fullest extent the law allows, neither you nor EcoSource IQ is liable to the
            other for indirect, incidental, special, consequential or punitive damages, or for lost
            profits, revenue, business or data, even if told they were possible. EcoSource IQ’s
            total liability for all claims about the Service is limited to the greater of what you
            paid us for it in the 12 months before the claim or $100.
          </p>
          <p>
            These limits don’t apply to amounts you owe for the Service, to your duty to cover
            claims under section 17, to a party’s fraud or intentional misconduct, or where the law
            doesn’t allow them.
          </p>

          <h3>17. Claims from other people</h3>
          <p>
            You agree to defend EcoSource IQ and its owners and employees, and cover the losses and
            reasonable legal costs, if someone else makes a claim because of your work, your
            Customer Data, your calls, texts or recordings, how you treat your workers, or your
            breaking these terms or the law. We will tell you promptly about the claim and
            cooperate. You don’t have to cover the part of a claim that we caused.
          </p>

          <h3>18. Disputes and Texas law</h3>
          <p>
            Tell us about a problem first at <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>,
            and we will both try to work it out for 30 days. Texas law governs these terms, without
            its conflict of law rules. A dispute that isn’t worked out is decided only in the state
            or federal courts located in Dallas County, Texas, and both sides agree to those courts.
            Either side can ask a court for urgent help at any time to protect its data, security or
            property.
          </p>

          <h3>19. Other terms</h3>
          <ul>
            <li>
              <b>Changes.</b> We may update these terms. We post the new version here with a new
              date. For a significant change, we tell account owners by email or in the app at least
              14 days before it takes effect, or sooner if the law or a security problem requires
              it, and we ask the owner to agree again in the app. If you don’t agree, you can
              cancel, and the terms you last agreed to apply until your account closes.
            </li>
            <li>
              <b>Notices.</b> We send notices to the owner’s email or in the app. Send yours to{" "}
              <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
            </li>
            <li>
              <b>Transfer.</b> You can’t transfer this agreement without our written yes, except to
              someone who buys your whole business. We can transfer it to a company that takes over
              Trade OS.
            </li>
            <li>
              <b>Events outside our control.</b> Neither side is responsible for delays caused by
              things it can’t reasonably control, such as storms, outages at other companies or
              government action. This doesn’t excuse payment.
            </li>
            <li>
              <b>The rest.</b> If part of these terms can’t be enforced, the rest still applies. Not
              enforcing a term once doesn’t give it up. These terms and the privacy policy are the
              whole agreement about the Service, unless we both signed something else.
            </li>
          </ul>

          <h3>20. Contact</h3>
          <p>
            {LEGAL_ADDRESS}
            <br />
            <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
          </p>
        </div>
      </div>
    </main>
  );
}
