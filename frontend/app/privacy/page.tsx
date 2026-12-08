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
      <p>Preflog keeps your account details, project settings, and endpoint settings while your account is active. We delete this data when we process your account deletion request.</p>
      <p>Once the Vercel integration is available, Preflog will delete its stored Vercel access token when you disconnect Vercel.</p>
      <p>To request a copy of your data or ask us to delete your account, email the privacy contact below. Requests are handled manually.</p>

      <h2>Privacy contact</h2>
      <p>Operator: Mohamed Mostafa<br />Contact: <a href="mailto:mohamedmostafa7474@gmail.com">mohamedmostafa7474@gmail.com</a></p>
    </main>
  );
}
