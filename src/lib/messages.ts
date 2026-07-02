import { randomUUID } from "node:crypto";
import { db } from "@/lib/db";

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

interface MessageRow {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  message: string;
  is_read: number;
  created_at: string;
}

function rowToMessage(row: MessageRow): ContactMessage {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email ?? "",
    message: row.message,
    isRead: !!row.is_read,
    createdAt: row.created_at,
  };
}

export function createMessage(input: {
  name: string;
  phone: string;
  email?: string;
  message: string;
}): void {
  db.prepare(
    `INSERT INTO messages (id, name, phone, email, message) VALUES (?, ?, ?, ?, ?)`
  ).run(randomUUID(), input.name, input.phone, input.email ?? "", input.message);
}

export function listMessages(): ContactMessage[] {
  const rows = db
    .prepare(`SELECT * FROM messages ORDER BY created_at DESC`)
    .all() as MessageRow[];
  return rows.map(rowToMessage);
}

export function markMessageRead(id: string): void {
  db.prepare(`UPDATE messages SET is_read = 1 WHERE id = ?`).run(id);
}

export function deleteMessage(id: string): void {
  db.prepare(`DELETE FROM messages WHERE id = ?`).run(id);
}

export function countUnreadMessages(): number {
  const row = db
    .prepare(`SELECT COUNT(*) as c FROM messages WHERE is_read = 0`)
    .get() as { c: number };
  return row.c;
}
