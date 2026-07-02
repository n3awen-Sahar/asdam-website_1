import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";

export async function getAdminUsername(): Promise<string | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

export async function requireAdmin(): Promise<string> {
  const username = await getAdminUsername();
  if (!username) {
    throw new Error("غير مصرح بهذا الإجراء");
  }
  return username;
}
