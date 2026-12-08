"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const sessionCookie = "preflog_session";

type ActionState = { error: string };

function apiUrl(path: string) {
  const origin = process.env.PREFLOG_API_URL ?? "http://localhost:3000";
  return new URL(path, origin);
}

export async function signIn(_: ActionState, form: FormData): Promise<ActionState> {
  const email = form.get("email");
  const password = form.get("password");

  if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
    return { error: "Enter your email and password." };
  }

  let response: Response;
  try {
    response = await fetch(apiUrl("/auth/login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim(), password }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8_000),
    });
  } catch {
    return { error: "The Preflog API is unavailable. Try again shortly." };
  }

  if ([400, 401, 403].includes(response.status)) {
    return { error: "Check your email and password and try again." };
  }

  const payload = response.ok ? await response.json().catch(() => null) : null;
  const token = payload?.data?.accessToken;
  if (typeof token !== "string" || !token) {
    return { error: "Preflog could not start your session. Try again shortly." };
  }

  (await cookies()).set(sessionCookie, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60,
  });

  redirect("/connect/vercel");
}

export async function signOut() {
  (await cookies()).delete(sessionCookie);
  redirect("/sign-in");
}

export async function hasSession() {
  return (await cookies()).has(sessionCookie);
}

export async function connectVercel(): Promise<ActionState> {
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!token) redirect("/sign-in");

  let response: Response;
  try {
    response = await fetch(apiUrl("/integrations/vercel/connect"), {
      method: "POST",
      headers: { Authorization: token },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8_000),
    });
  } catch {
    return { error: "The Preflog API is unavailable. Try again shortly." };
  }

  if ([401, 403].includes(response.status)) {
    return { error: "Your session has expired. Sign out and sign back in." };
  }
  if (response.status === 404) {
    return { error: "The Vercel connection is not configured on this Preflog server yet." };
  }
  if (!response.ok) {
    return { error: "Preflog could not start the Vercel connection. Try again shortly." };
  }

  const payload = await response.json().catch(() => null);
  const value = payload?.data?.url;
  const url = typeof value === "string" ? URL.parse(value) : null;
  if (
    !url ||
    url.origin !== "https://vercel.com" ||
    url.username ||
    url.password ||
    !/^\/integrations\/[a-z0-9-]+\/new$/.test(url.pathname) ||
    !url.searchParams.get("state")
  ) {
    return { error: "Preflog did not receive a valid Vercel install link." };
  }

  redirect(url.href);
}
