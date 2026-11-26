"use server";

import { redirect } from "next/navigation";
import { API_URL } from "@/lib/api";
import { saveToken } from "@/lib/session";

export type LoginState = { email: string; error: string } | undefined;

export async function login(_previous: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST", body: new URLSearchParams({ username: email, password }), cache: "no-store",
  });
  if (response.status === 401) return { email, error: "Неверная почта или пароль" };
  if (!response.ok) throw new Error(`API error: ${response.status}`);
  const { access_token } = await response.json();
  await saveToken(access_token);
  redirect("/account");
}
