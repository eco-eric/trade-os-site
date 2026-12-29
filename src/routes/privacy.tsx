import { createFileRoute, Link } from "@tanstack/react-router";
import { LEGAL_ADDRESS, LEGAL_DATE, LEGAL_EMAIL } from "@/lib/legal";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy · Trade OS" },
      {
        name: "description",
        content:
          "What Trade OS collects, why, who sees it and what choices you have, including Bach chats and Google data.",
      },
      { property: "og:title", content: "Privacy policy · Trade OS" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <main>
      <div className="wrap">
        <div className="page-head">
          <span className="mono kick">The fine print</span>
          <h1>Privacy policy</h1>
          <p>Effective {LEGAL_DATE}</p>
        </div>

        <div className="legal">
          <p>
            This policy covers trade-os.pro and the Trade OS app at app.trade-os.pro, including Bach
            (together, the “Service”). The Service is made by EcoSource IQ LLC (“we”, “us”).{" "}
            <a href="https://tech.trade-os.pro/connect/privacy/">Trade OS Connect</a>,{" "}
            <a href="https://workedge.pro/privacy">WorkEdge Pro</a>,{" "}
            <a href="https://ottopay.pro/privacy">OttoPay</a> and{" "}
            <a href="https://rhoeflow.pro/privacy">RhoeFlow</a> have their own policies. This one
            covers the information Trade OS gets from them.
          </p>
          <p>
            <b>The short version.</b> Trade OS is a work tool. What you put in it is your company’s
            business record. We use it to run the Service. We don’t sell personal information, and
            we don’t show ads.
          </p>

          <h3>If a contractor has your information</h3>
          <p>
            Contractors use Trade OS to keep track of their customers and jobs. If you are a
            contractor’s customer or crew member, that company decides what is kept about you and we
            handle it for them. Ask the company first. If you ask us, we may pass your request to
            it.
          </p>

          <h3>What we collect</h3>
          <ul>
            <li>
              <b>Waitlist.</b> Your name, company, market, phone, email, and what you tell us about
              your business.
            </li>
            <li>
              <b>Account.</b> Your name, email, role, company and settings. If you sign in with
              Google, we also get your profile picture.
            </li>
            <li>
              <b>Company records.</b> Customers, addresses, phone numbers, jobs, appointments,
              estimates, equipment, notes, files, tasks, timesheets, receipts and pay rates that
              your company enters, imports or connects.
            </li>
            <li>
              <b>Bach and Tech help.</b> Your questions, the files, photos and recordings you send,
              the answers, and a log of what Bach did.
            </li>
            <li>
              <b>Voice.</b> When you talk instead of typing, your speech is turned into text by your
              device’s or browser’s speech service, and we receive the text.
            </li>
            <li>
              <b>Email, calls and texts.</b> Customer email your company sends or connects. When
              your company uses Trade OS Connect, the call, text, voicemail and recording records it
              shares with Trade OS. The Connect policy says what Connect itself keeps.
            </li>
            <li>
              <b>Saved logins.</b> If an admin saves a login for a website Bach may use, the
              password is stored encrypted and isn’t shown again.
            </li>
            <li>
              <b>Location.</b> If you allow it, the phone version checks where you are when you open
              it, to show how far you are from your next job. That happens on your phone. We don’t
              save it or track you.
            </li>
            <li>
              <b>Technical information.</b> IP address, browser and device type, pages requested,
              sign-in times and errors.
            </li>
          </ul>
          <p>
            We also get information from others when your company uses those features: apps it
            connects, address and map services, and public property records about a job address.
          </p>

          <h3>Google user data</h3>
          <p>
            <b>Signing in.</b> “Sign in with Google” gives us only your name, email address and
            profile picture. We use them to create your account, sign you in and show who is signed
            in.
          </p>
          <p>
            <b>Calendars and mailboxes your company connects.</b> These are separate from signing in
            and are off until your company sets them up. If your company shares a Google Calendar
            with Trade OS, we read, add, change and remove events on it to keep the schedule in
            step. If a company mailbox is connected, we read customer replies and file them with the
            customer. If your company connects its Google Analytics or Search Console, we read those
            reports. Your company can disconnect any of these in Google or by asking us.
          </p>
          <p>
            Trade OS’s use and transfer of information received from Google APIs adheres to the{" "}
            <a
              href="https://developers.google.com/terms/api-services-user-data-policy"
              rel="noopener"
            >
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements. We don’t sell Google user data, use it for
            advertising, or use it to train generalized AI or machine-learning models. We use it
            only for the feature you connected. That can include Bach when you ask about your
            schedule or customer email, and then we pass an AI provider only what that answer needs,
            as Google’s policy allows. Neither our staff nor our providers’ staff may read it unless
            you agree to it for something specific, or it’s needed for security or to follow the
            law. We won’t transfer it to a new owner of Trade OS without your clear consent first.
            For Google user data, this section wins over anything else in this policy that allows
            more.
          </p>

          <h3>How we use information</h3>
          <ul>
            <li>To run, secure, fix and support the Service.</li>
            <li>
              To improve the Service, using account and technical information and the feedback you
              send us.
            </li>
            <li>To answer your questions with Bach and do the work you ask for or approve.</li>
            <li>To contact you about the waitlist, the beta, your account or a change.</li>
            <li>To measure use and work out what a company owes.</li>
            <li>To follow the law and protect people, their rights and the Service.</li>
          </ul>
          <p>
            We don’t use your company’s records or your chats to train our own AI models, and we
            don’t use them to make automated decisions about you that have legal or similar effects.
          </p>

          <h3>Your chats with Bach</h3>
          <p>
            Bach is a work tool. Your conversations with Bach and your Tech help questions are
            stored as part of your company’s records. Don’t put personal secrets, passwords or
            health details in them.
          </p>
          <p>
            <b>Private by default.</b> When you talk to Bach on your own and the chat is not about a
            job, the conversation is shown only to you. Your company’s owner, admins and coworkers
            can’t open it in the app.
          </p>
          <p>
            <b>What others at your company can see,</b> based on their role:
          </p>
          <ul>
            <li>
              your chats with Bach about a job, from the point the job is tagged or opened. Bach
              labels these chats before you type. Prices and customer contact details are shown only
              to people whose role allows them
            </li>
            <li>
              questions and answers in a group chat, job chat or team call, and anything you choose
              to share or save to a job, including Tech help questions about a job
            </li>
            <li>
              records you ask Bach to add or change, and a log of the actions Bach took, without the
              words of your private chats
            </li>
            <li>totals, such as how many questions your company asked and what they cost</li>
          </ul>
          <p>
            <b>Stored, not secret.</b> Private chats are still stored with your company’s records,
            so don’t expect them to be confidential in every situation.
          </p>
          <p>
            <b>When we may open or hand over a conversation:</b>
          </p>
          <ul>
            <li>when a law, subpoena, court order or other legal process requires it</li>
            <li>
              when your company makes a written request for a legal claim, an investigation, a
              safety concern or another serious business reason, and we approve it
            </li>
            <li>
              when needed to protect someone’s safety, or to find and stop fraud, abuse or a
              security problem
            </li>
            <li>when needed to fix a problem you or your company asked us to look at</li>
          </ul>
          <p>We limit what we open to what is needed.</p>

          <h3>Who else can see information</h3>
          <p>
            <b>Your company.</b> People at your company see its records based on their role. Other
            companies on Trade OS can’t see them.
          </p>
          <p>
            <b>Providers that help us run the Service.</b> They get what they need to do their part:
          </p>
          <ul>
            <li>Supabase: database, sign-in and file storage</li>
            <li>Vercel: hosting, Bach, and the AI Gateway that passes questions to AI models</li>
            <li>Cloudflare: network, security and hosting for trade-os.pro</li>
            <li>
              Anthropic, Google, OpenAI and xAI: the AI models that answer questions and read files.
              ElevenLabs: the voice that reads answers out loud. OpenRouter: a backup path to AI
              models
            </li>
            <li>Google: sign-in, maps, and the calendars and reports your company connects</li>
            <li>Resend: email we send for you and your company</li>
            <li>Twilio: calls and texts</li>
            <li>RentCast: public property records for an address your company looks up</li>
            <li>Firecrawl: searches for equipment documents</li>
          </ul>
          <p>
            <b>Apps your company connects.</b> Trade OS shares customer and job details with
            WorkEdge Pro, OttoPay and other apps your company turns on, and with websites it asks
            Bach to use.
          </p>
          <p>
            <b>The law and safety.</b> We share information when the law requires it, or to protect
            someone’s safety or rights.
          </p>
          <p>
            <b>A new owner.</b> If Trade OS is sold or merged, information may move to the new owner
            under this policy.
          </p>
          <p>
            <b>We don’t sell personal information</b> or share it for targeted advertising.
          </p>

          <h3>Where it is stored</h3>
          <p>
            The Trade OS database is in the United States. WorkEdge Pro’s database, including its
            job photos, videos and files, is currently in Singapore. Our providers and team members
            may handle information in other countries.
          </p>

          <h3>How long we keep it</h3>
          <p>
            We keep account information and company records while the company uses Trade OS, unless
            the company deletes them sooner. After a company’s account closes, it has 30 days to ask
            for a copy, and we delete its records within 90 days after that. Copies in backups can
            last up to 90 days more. We keep waitlist information until you join, ask us to delete
            it or we no longer need it. We may keep what the law requires, and our own account,
            billing, dispute and security records.
          </p>

          <h3>Your choices and rights</h3>
          <p>
            Wherever you live, you can ask us to tell you what we have about you, give you a copy,
            correct it or delete it. If you use Trade OS, email{" "}
            <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a> from the address you use with us. If
            you don’t, email us and tell us how to find you. Someone you choose in writing can ask
            for you. We confirm it’s you and answer within 45 days. We won’t treat you differently
            for asking. <Link to="/delete-account">How to delete your account</Link> has the steps.
          </p>
          <p>
            If the information belongs to a company’s account, that company decides. We send your
            request to it or tell you to contact it. If we say no, we tell you why. You can appeal
            by replying to that email, and we answer an appeal within 45 days. If you still
            disagree, you can contact your state’s attorney general. In Texas, use the{" "}
            <a
              href="https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint"
              rel="noopener"
            >
              attorney general’s complaint page
            </a>
            .
          </p>

          <h3>Cookies</h3>
          <p>
            We use cookies and browser storage to keep you signed in, remember your settings and
            keep the Service secure. Trade OS has no ad trackers. We don’t track you across other
            websites, so a “Do Not Track” or Global Privacy Control signal doesn’t change how the
            Service works.
          </p>

          <h3>Security</h3>
          <p>
            Information is encrypted while it travels between you and us. Each company’s records are
            kept separate, and access depends on role. No system is perfect. If you think your
            account was misused, tell us right away.
          </p>

          <h3>Children</h3>
          <p>
            The Service is for businesses. It isn’t for anyone under 16, and we don’t knowingly
            collect information from children.
          </p>

          <h3>Changes</h3>
          <p>
            If we change this policy, we post the new version here and change the date at the top.
            If the change is significant, we also tell account owners by email or in the app.
          </p>

          <h3>Contact</h3>
          <p>
            {LEGAL_ADDRESS}
            <br />
            <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
          </p>
          <p>
            See also our <Link to="/terms">terms of service</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
