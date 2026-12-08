import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help signing in to Preflog, connecting Vercel, and verifying a deployment URL.",
};

export default function SupportPage() {
  const supportEmail = process.env.PREFLOG_SUPPORT_EMAIL?.trim();

  return (
    <main id="content" className="reading-page">
      <h1>Preflog support</h1>
      <p className="intro">Get help with your account, Vercel connection, or deployment verification.</p>

      <h2>Signing in</h2>
      <p>Use the email address you registered with Preflog. If your session has expired, <Link href="/sign-in">sign in again</Link> before starting the Vercel connection.</p>

      <h2>Connecting Vercel</h2>
      <p>Follow the <Link href="/docs/vercel">Vercel setup guide</Link> to choose the team and project you want to share. If the project is missing, check that you’re signed into the Vercel account that has access to it.</p>

      <h2>Verifying a deployment</h2>
      <p>Compare your target hostname with the address shown for the deployment in Vercel. Check that the deployment belongs to the project you shared with Preflog.</p>

      {supportEmail && (
        <>
          <h2>Contact support</h2>
          <p>Email <a href={`mailto:${supportEmail}`}>{supportEmail}</a>. Include the page you were on and the error message. Leave out passwords and access tokens.</p>
        </>
      )}
    </main>
  );
}
