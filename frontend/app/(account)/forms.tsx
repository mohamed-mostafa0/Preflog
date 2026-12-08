"use client";

import { useActionState } from "react";
import { connectVercel, signIn } from "./actions";

export function SignInForm() {
  const [state, action, pending] = useActionState(signIn, { error: "" });

  return (
    <form action={action} className="account-form">
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required />
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <button className="button primary" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}

export function ConnectForm() {
  const [state, action, pending] = useActionState(connectVercel, { error: "" });

  return (
    <form action={action} className="account-form">
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <button className="button primary" disabled={pending}>
        {pending ? "Opening Vercel…" : "Connect Vercel"}
      </button>
    </form>
  );
}
