import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <main id="content" className="reading-page">
      <h1>Privacy Policy</h1>
      <p className="notice">Draft for review. Confirm Preflog’s actual data handling and contact details before publishing.</p>

      <h2>Preflog accounts</h2>
      <p>Preflog uses your email address to sign you in and uses a session cookie to keep you signed in when moving between pages.</p>

      <h2>Vercel connection</h2>
      <p>The planned integration uses a server-side access token to check the projects you share and identify the deployment URLs assigned to them. You can revoke access by uninstalling the integration from Vercel.</p>

      <h2>Retention and deletion</h2>
      <p>[Confirm what is retained, for how long, and how users can request access or deletion.]</p>

      <h2>Privacy contact</h2>
      <p>Operator: [Preflog operator name]<br />Contact: [public privacy email]</p>
    </main>
  );
}
