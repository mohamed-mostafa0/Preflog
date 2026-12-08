"use client";

import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { signIn } from "../actions";

export function SignInForm() {
  const router = useRouter();
  const form = useFormik({
    initialValues: { email: "", password: "" },
    onSubmit: async ({ email, password }, { setStatus, resetForm }) => {
      setStatus(undefined);
      const credentials = new FormData();
      credentials.set("email", email);
      credentials.set("password", password);

      try {
        const result = await signIn(credentials);
        if (result.error) {
          setStatus(result.error);
          return;
        }

        resetForm();
        router.replace("/connect/vercel");
      } catch {
        setStatus("Preflog could not sign you in. Try again shortly.");
      }
    },
  });

  return (
    <form method="post" onSubmit={form.handleSubmit} className="account-form">
      <label htmlFor="email">Email</label>
      <input
        {...form.getFieldProps("email")}
        id="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        required
      />
      <label htmlFor="password">Password</label>
      <input
        {...form.getFieldProps("password")}
        id="password"
        type="password"
        autoComplete="current-password"
        required
      />
      {typeof form.status === "string" && <p className="form-error" role="alert">{form.status}</p>}
      <button type="submit" className="button primary" disabled={form.isSubmitting}>
        {form.isSubmitting ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
