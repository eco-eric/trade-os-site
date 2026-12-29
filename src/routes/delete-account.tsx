import { createFileRoute, Link } from "@tanstack/react-router";
import { LEGAL_ADDRESS, LEGAL_EMAIL } from "@/lib/legal";

const SUBJECT = "Delete my Trade OS account";
const MAILTO = `mailto:${LEGAL_EMAIL}?subject=${encodeURIComponent(SUBJECT)}`;

export const Route = createFileRoute("/delete-account")({
  head: () => ({
    meta: [
      { title: "Delete your account · Trade OS" },
      {
        name: "description",
        content: "How to ask for your Trade OS account to be deleted, what goes and what is kept.",
      },
      { property: "og:title", content: "Delete your account · Trade OS" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: DeleteAccount,
});

function DeleteAccount() {
  return (
    <main>
      <div className="wrap">
        <div className="page-head">
          <span className="mono kick">Trade OS app</span>
          <h1>Delete your account</h1>
          <p>For the Trade OS app and app.trade-os.pro, made by EcoSource IQ LLC</p>
        </div>

        <div className="legal">
          <h3>How to ask</h3>
          <ol>
            <li>
              Email <a href={MAILTO}>{LEGAL_EMAIL}</a> from the address you sign in with.
            </li>
            <li>Use the subject “{SUBJECT}”.</li>
            <li>
              Say whether you want your own sign-in deleted, or your whole company’s account. Only
              someone who can act for the company can ask for the second.
            </li>
          </ol>
          <p>We confirm it’s you and answer within 45 days. Asking is free.</p>

          <h3>Delete some information, not the account</h3>
          <p>
            You can keep your account and ask us to delete only part of what we have. Send the same
            email and tell us what you want removed.
          </p>

          <h3>What is deleted</h3>
          <ul>
            <li>
              <b>Your own account.</b> Your sign-in, name, email and profile picture.
            </li>
            <li>
              <b>A whole company’s account.</b> Its customers, jobs, appointments, estimates, notes,
              files, chats with Bach and people’s sign-ins. The company has 30 days after closing to
              ask for a copy. We delete its records within 90 days after that.
            </li>
          </ul>

          <h3>What may be kept</h3>
          <ul>
            <li>
              <b>Your company’s records.</b> Jobs, notes, photos and other work you added belong to
              the company you work for. That company decides what happens to them, so we send that
              part of your request to it or tell you to contact it.
            </li>
            <li>
              <b>Backups.</b> Copies in backups can last up to 90 days more.
            </li>
            <li>
              <b>What we must keep.</b> What the law requires, and our own account, billing, dispute
              and security records.
            </li>
          </ul>

          <h3>Other apps</h3>
          <p>
            Trade OS Connect, WorkEdge Pro, OttoPay and RhoeFlow are separate apps with their own
            policies. If you use them too, say so in your email.
          </p>

          <h3>Contact</h3>
          <p>
            {LEGAL_ADDRESS}
            <br />
            <a href={MAILTO}>{LEGAL_EMAIL}</a>
          </p>
          <p>
            See also our <Link to="/privacy">privacy policy</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
