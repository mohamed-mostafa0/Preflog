import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { signOut } from "@/features/auth/actions";
import { hasSession } from "@/lib/session";
import { ConnectForm } from "@/features/vercel/components/ConnectForm";

export const metadata: Metadata = { title: "Connect Vercel" };

export default async function ConnectVercelPage({
  searchParams,
}: {
  searchParams: Promise<{ result?: string | string[] }>;
}) {
  if (!(await hasSession())) redirect("/sign-in");
  const { result } = await searchParams;

  return (
    <main id="content" className="account-shell">
      <section className="account-card">
        <h1>Connect Vercel</h1>
        <p>Choose which Vercel projects Preflog can read to verify your deployment URLs.</p>
        {result === "connected" && <p role="status">Your Vercel connection was saved.</p>}
        {result === "failed" && (
          <p className="form-error" role="alert">
            Preflog could not finish connecting to Vercel. Try connecting again.
          </p>
        )}
        <ConnectForm />
        <div className="account-links">
          <Link href="/docs/vercel">Read the setup guide</Link>
          <form action={signOut}><button className="text-button">Sign out</button></form>
        </div>
      </section>
    </main>
  );
}
