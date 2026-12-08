import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { hasSession, signOut } from "../../actions";
import { ConnectForm } from "../../forms";

export const metadata: Metadata = { title: "Connect Vercel" };

export default async function ConnectVercelPage() {
  if (!(await hasSession())) redirect("/sign-in");

  return (
    <main id="content" className="account-shell">
      <section className="account-card">
        <h1>Connect Vercel</h1>
        <p>Choose which Vercel projects Preflog can read to verify your deployment URLs.</p>
        <ConnectForm />
        <div className="account-links">
          <Link href="/docs/vercel">Read the setup guide</Link>
          <form action={signOut}><button className="text-button">Sign out</button></form>
        </div>
      </section>
    </main>
  );
}
