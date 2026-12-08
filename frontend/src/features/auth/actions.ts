"use server";

import { redirect } from "next/navigation";
import { api } from "@/lib/api";
import { clearSession, setSession } from "@/lib/session";

type LoginResponse = { data?: { accessToken?: unknown } };

export async function signIn(form: FormData) {
  const email = form.get("email");
  const password = form.get("password");

  if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
    return { error: "Enter your email and password." };
  }

  let response;
  try {
    response = await api.post<LoginResponse>("/auth/login", { email: email.trim(), password });
  } catch {
    return { error: "The Preflog API is unavailable. Try again shortly." };
  }

  if ([400, 401, 403].includes(response.status)) {
    return { error: "Check your email and password and try again." };
  }

  const token = response.status < 300 ? response.data?.data?.accessToken : undefined;
  console.log(response.status);
  
  if (typeof token !== "string" || !token) {
    return { error: "Preflog could not start your session. Try again shortly." };
  }

  await setSession(token);
  return { error: "" };
}

export async function signOut() {
  await clearSession();
  redirect("/sign-in");
}
