import { cookies } from "next/headers";

const sessionCookie = "preflog_session";

export async function setSession(token: string) {
  (await cookies()).set(sessionCookie, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60,
  });
}

export async function clearSession() {
  (await cookies()).delete(sessionCookie);
}

export async function getSessionToken() {
  return (await cookies()).get(sessionCookie)?.value;
}

export async function hasSession() {
  return (await cookies()).has(sessionCookie);
}
