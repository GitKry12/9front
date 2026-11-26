import "server-only";
import { cookies } from "next/headers";

export async function saveToken(token: string) {
  (await cookies()).set("session", token, {
    httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 900,
  });
}

export async function readToken() {
  return (await cookies()).get("session")?.value;
}

export async function deleteSession() {
  (await cookies()).delete("session");
}
