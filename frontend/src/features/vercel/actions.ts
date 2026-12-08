"use server";

import { api } from "@/lib/api";
import { getSessionToken } from "@/lib/session";

type ConnectResponse = { data?: { url?: unknown } };
type ConnectResult = { url: string } | { error: string };

export async function connectVercel(): Promise<ConnectResult> {
  const token = await getSessionToken();
  if (!token) return { url: "/sign-in" };

  let response;
  try {
    response = await api.post<ConnectResponse>("/integrations/vercel/connect", undefined, {
      headers: { Authorization: token },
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
  if (response.status >= 400) {
    return { error: "Preflog could not start the Vercel connection. Try again shortly." };
  }

  const value = response.data?.data?.url;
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

  return { url: url.href };
}
