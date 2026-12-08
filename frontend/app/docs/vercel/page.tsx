import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Vercel setup",
  description: "How Preflog uses a Vercel connection to verify a deployment URL.",
};

export default function VercelDocsPage() {
  return (
    <main id="content" className="reading-page">
      <h1>Connect Preflog to Vercel</h1>
      <p className="intro">Share access to a Vercel project so Preflog can check that its deployment URL belongs to that project.</p>

      <h2>Connect your account</h2>
      <ol>
        <li>Sign in to Preflog and open <Link href="/connect/vercel">Connect Vercel</Link>.</li>
        <li>On Vercel, select your team and the project you want to share. Review the requested permissions and confirm the installation.</li>
        <li>Use the host assigned to that project as your Preflog target. This can be the project's default <code>vercel.app</code> address.</li>
      </ol>

      <h2>If Preflog cannot verify a URL</h2>
      <p>Check that the URL uses the exact hostname assigned to your deployment, and that you granted Preflog access to the correct project and team.</p>

      <h2>Disconnect Preflog</h2>
      <p>In your Vercel dashboard, open Integrations, select Preflog, and uninstall it from its settings. This removes the integration's access to the selected projects.</p>
      <p><a href="https://vercel.com/docs/integrations/install-an-integration/add-a-connectable-account">Manage connected accounts in Vercel</a></p>
    </main>
  );
}
