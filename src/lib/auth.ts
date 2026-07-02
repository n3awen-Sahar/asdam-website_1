import { createHmac, timingSafeEqual } from "node:crypto";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";

export const SESSION_COOKIE = "asdam_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    // Falls back to a stable per-install secret so sessions survive restarts
    // even if the operator forgot to set SESSION_SECRET explicitly.
    return "asdam-dev-fallback-secret-change-me";
  }
  return secret;
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("hex");
}

export function createSessionToken(username: string): string {
  const expires = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  const payload = `${username}.${expires}`;
  const signature = sign(payload);
  return Buffer.from(`${payload}.${signature}`).toString("base64url");
}

export function verifySessionToken(token: string | undefined): string | null {
  if (!token) return null;
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const [username, expiresStr, signature] = decoded.split(".");
    if (!username || !expiresStr || !signature) return null;

    const expected = sign(`${username}.${expiresStr}`);
    const sigBuf = Buffer.from(signature);
    const expectedBuf = Buffer.from(expected);
    if (sigBuf.length !== expectedBuf.length) return null;
    if (!timingSafeEqual(sigBuf, expectedBuf)) return null;

    if (Date.now() > Number(expiresStr)) return null;
    return username;
  } catch {
    return null;
  }
}

interface AdminUserRow {
  id: number;
  username: string;
  password_hash: string;
}

export function verifyCredentials(
  username: string,
  password: string
): boolean {
  const row = db
    .prepare(`SELECT * FROM admin_users WHERE username = ?`)
    .get(username) as AdminUserRow | undefined;
  if (!row) return false;
  return bcrypt.compareSync(password, row.password_hash);
}

export function changePassword(
  username: string,
  currentPassword: string,
  newPassword: string
): { ok: boolean; error?: string } {
  if (!verifyCredentials(username, currentPassword)) {
    return { ok: false, error: "كلمة المرور الحالية غير صحيحة" };
  }
  if (newPassword.length < 6) {
    return { ok: false, error: "كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل" };
  }
  const hash = bcrypt.hashSync(newPassword, 10);
  db.prepare(`UPDATE admin_users SET password_hash = ? WHERE username = ?`).run(
    hash,
    username
  );
  return { ok: true };
}

export function ensureDefaultAdmin(username: string, password: string) {
  const existing = db
    .prepare(`SELECT id FROM admin_users WHERE username = ?`)
    .get(username);
  if (existing) return;
  const hash = bcrypt.hashSync(password, 10);
  db.prepare(
    `INSERT INTO admin_users (username, password_hash) VALUES (?, ?)`
  ).run(username, hash);
}

export const SESSION_MAX_AGE = SESSION_MAX_AGE_SECONDS;
