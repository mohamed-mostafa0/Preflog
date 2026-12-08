import type { Metadata } from "next";
import Link from "next/link";
import { SignInForm } from "@/features/auth/components/SignInForm";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <main id="content" className="account-shell">
      <section className="account-card" aria-labelledby="sign-in-title" data-enter>
        <h1 id="sign-in-title">Sign in to Preflog</h1>
        <p>Use your Preflog email and password.</p>
        <SignInForm />
      </section>
      <Link className="account-help" href="/docs/vercel">Read the Vercel setup guide</Link>
    </main>
  );
}
