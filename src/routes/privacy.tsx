import { createFileRoute, Link } from "@tanstack/react-router";
import { ChapterCard } from "@/components/trade/ChapterCard";

// DRAFT. Eric is finalizing this policy. Before submitting the Google OAuth app
// for brand verification: confirm the legal entity name, the contact address,
// the effective date, and remove the draft notice below.
const EFFECTIVE_DATE = "December 3, 2026";
const CONTACT_EMAIL = "privacy@trade-os.pro";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Trade OS" },
      {
        name: "description",
        content: "How Trade-OS collects, uses, and protects information, including data received through Google Sign-In.",
      },
      { property: "og:title", content: "Privacy Policy — Trade OS" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <main>
      <div className="wrap">
        <ChapterCard
          eyebrow={<>The Fine Print</>}
          title={<>Privacy Policy</>}
          subtitle={<>Effective {EFFECTIVE_DATE}</>}
        />

        <p className="draft-note">
          <b>Draft.</b> Trade-OS is in private beta and this policy is being finalized. The final
          version will replace this one at the same address.
        </p>

        <div className="legal">
          <p>
            This policy explains how Trade-OS (“Trade-OS”, “we”, “us”) collects, uses, and protects
            information when you visit trade-os.pro, join the waitlist, or use the Trade-OS
            application at app.trade-os.pro (together, the “Service”).
          </p>

          <h3>Information We Collect</h3>
          <ul>
            <li>
              <b>Waitlist and contact forms.</b> Your name, company, the market you serve, phone,
              email, and anything you choose to tell us about your business.
            </li>
            <li>
              <b>Account information.</b> When you sign in to the application, your name, email
              address, and profile picture. If you use Google Sign-In, we receive these from Google
              (see below).
            </li>
            <li>
              <b>Business records you put into the Service.</b> Customers, addresses, jobs,
              estimates, equipment, notes, photos, and messages that you or your team enter or
              import. You control this data; we process it to provide the Service to you.
            </li>
            <li>
              <b>Technical information.</b> Basic logs such as IP address, browser type, and pages
              requested, used to operate and secure the Service.
            </li>
          </ul>

          <h3>Google Sign-In And Google User Data</h3>
          <p>
            The application offers “Sign in with Google.” When you use it, we request only your
            basic profile: your name, email address, and profile picture (the openid, email, and
            profile scopes). We use this information only to create and authenticate your account
            and to show who is signed in. We do not request access to your Gmail, Google Drive,
            Calendar, or contacts.
          </p>
          <p>
            Trade-OS’s use and transfer of information received from Google APIs adheres to the{" "}
            <a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener">
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements. We do not sell Google user data, do not use it
            for advertising, and do not use it to train generalized AI or machine-learning models.
          </p>

          <h3>How We Use Information</h3>
          <ul>
            <li>To provide, maintain, and secure the Service.</li>
            <li>To contact you about the waitlist, your account, or the beta.</li>
            <li>To run AI features you use inside the Service, on your own company’s records.</li>
            <li>To comply with legal obligations.</li>
          </ul>
          <p>We do not sell personal information.</p>

          <h3>Service Providers</h3>
          <p>
            We rely on a small number of providers to run the Service, such as hosting (Vercel),
            database and authentication (Supabase), DNS and security (Cloudflare), and AI model
            providers for AI features. They process data on our behalf and only as needed to
            provide their services to us.
          </p>

          <h3>Data Retention And Deletion</h3>
          <p>
            We keep information for as long as your account is active or as needed to provide the
            Service. You can ask us to delete your account, your waitlist entry, or your data at any
            time by emailing <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Deleting your
            account also removes the Google profile information we stored for it.
          </p>

          <h3>Security</h3>
          <p>
            Data is encrypted in transit, access is restricted by account and role, and business
            records are separated by company. No system is perfectly secure, but we work to protect
            your information.
          </p>

          <h3>Children</h3>
          <p>The Service is for businesses and is not directed to children under 13.</p>

          <h3>Changes</h3>
          <p>
            If we change this policy, we will post the new version here and update the effective
            date.
          </p>

          <h3>Contact</h3>
          <p>
            Questions or requests: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>

          <p style={{ marginTop: "30px" }}>
            <Link to="/">Back to the home page</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
