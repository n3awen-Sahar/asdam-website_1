import { randomUUID } from "node:crypto";
import { db } from "@/lib/db";

export interface Item {
  id: string;
  collection: string;
  sortOrder: number;
  data: Record<string, string>;
  updatedAt: string;
}

interface ItemRow {
  id: string;
  collection: string;
  sort_order: number;
  data: string;
  updated_at: string;
}

function rowToItem(row: ItemRow): Item {
  return {
    id: row.id,
    collection: row.collection,
    sortOrder: row.sort_order,
    data: JSON.parse(row.data),
    updatedAt: row.updated_at,
  };
}

export function listItems(collection: string): Item[] {
  const rows = db
    .prepare(
      `SELECT * FROM items WHERE collection = ? ORDER BY sort_order ASC, updated_at ASC`
    )
    .all(collection) as ItemRow[];
  return rows.map(rowToItem);
}

export function getItem(collection: string, id: string): Item | null {
  const row = db
    .prepare(`SELECT * FROM items WHERE collection = ? AND id = ?`)
    .get(collection, id) as ItemRow | undefined;
  return row ? rowToItem(row) : null;
}

export function createItem(
  collection: string,
  data: Record<string, string>
): Item {
  const id = randomUUID();
  const maxOrder = db
    .prepare(
      `SELECT COALESCE(MAX(sort_order), -1) as maxOrder FROM items WHERE collection = ?`
    )
    .get(collection) as { maxOrder: number };
  const sortOrder = maxOrder.maxOrder + 1;
  db.prepare(
    `INSERT INTO items (id, collection, sort_order, data, updated_at) VALUES (?, ?, ?, ?, datetime('now'))`
  ).run(id, collection, sortOrder, JSON.stringify(data));
  return getItem(collection, id)!;
}

export function updateItem(
  collection: string,
  id: string,
  data: Record<string, string>
): Item | null {
  const result = db
    .prepare(
      `UPDATE items SET data = ?, updated_at = datetime('now') WHERE collection = ? AND id = ?`
    )
    .run(JSON.stringify(data), collection, id);
  if (result.changes === 0) return null;
  return getItem(collection, id);
}

export function deleteItem(collection: string, id: string): boolean {
  const result = db
    .prepare(`DELETE FROM items WHERE collection = ? AND id = ?`)
    .run(collection, id);
  return result.changes > 0;
}

export function reorderItems(collection: string, orderedIds: string[]) {
  const update = db.prepare(
    `UPDATE items SET sort_order = ? WHERE collection = ? AND id = ?`
  );
  const tx = db.transaction((ids: string[]) => {
    ids.forEach((id, index) => update.run(index, collection, id));
  });
  tx(orderedIds);
}

// ---------- Settings (key/value site-wide content) ----------

export function getSetting(key: string, fallback = ""): string {
  const row = db.prepare(`SELECT value FROM settings WHERE key = ?`).get(key) as
    | { value: string }
    | undefined;
  return row ? row.value : fallback;
}

export function getSettings(keys: string[]): Record<string, string> {
  const result: Record<string, string> = {};
  for (const key of keys) {
    result[key] = getSetting(key);
  }
  return result;
}

export function setSetting(key: string, value: string) {
  db.prepare(
    `INSERT INTO settings (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`
  ).run(key, value);
}

export function setSettings(values: Record<string, string>) {
  const tx = db.transaction((entries: [string, string][]) => {
    for (const [key, value] of entries) {
      setSetting(key, value);
    }
  });
  tx(Object.entries(values));
}

export function getAllSettings(): Record<string, string> {
  const rows = db.prepare(`SELECT key, value FROM settings`).all() as {
    key: string;
    value: string;
  }[];
  const result: Record<string, string> = {};
  for (const row of rows) result[row.key] = row.value;
  return result;
}
