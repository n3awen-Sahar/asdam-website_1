"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  COLLECTIONS,
  COLLECTION_PUBLIC_PATHS,
  isValidCollection,
} from "@/lib/collections";
import {
  createItem,
  deleteItem,
  getItem,
  listItems,
  reorderItems,
  updateItem,
  setSettings,
} from "@/lib/content";
import { ALL_SETTINGS_KEYS } from "@/lib/settings-schema";
import { changePassword } from "@/lib/auth";
import { requireAdmin } from "@/lib/admin-guard";
import { deleteMessage, markMessageRead } from "@/lib/messages";

function revalidateCollection(collection: string) {
  revalidatePath(`/admin/${collection}`);
  for (const p of COLLECTION_PUBLIC_PATHS[collection] || []) {
    revalidatePath(p);
  }
}

function extractFields(collection: string, formData: FormData) {
  const schema = COLLECTIONS[collection];
  const data: Record<string, string> = {};
  for (const field of schema.fields) {
    data[field.key] = (formData.get(field.key)?.toString() ?? "").trim();
  }
  return data;
}

export async function createItemAction(collection: string, formData: FormData) {
  await requireAdmin();
  if (!isValidCollection(collection)) throw new Error("قسم غير صالح");

  const data = extractFields(collection, formData);
  createItem(collection, data);
  revalidateCollection(collection);
  redirect(`/admin/${collection}`);
}

export async function updateItemAction(
  collection: string,
  id: string,
  formData: FormData
) {
  await requireAdmin();
  if (!isValidCollection(collection)) throw new Error("قسم غير صالح");

  const data = extractFields(collection, formData);
  updateItem(collection, id, data);
  revalidateCollection(collection);
  redirect(`/admin/${collection}`);
}

export async function deleteItemAction(collection: string, id: string) {
  await requireAdmin();
  if (!isValidCollection(collection)) throw new Error("قسم غير صالح");

  deleteItem(collection, id);
  revalidateCollection(collection);
  redirect(`/admin/${collection}`);
}

export async function moveItemAction(
  collection: string,
  id: string,
  direction: "up" | "down"
) {
  await requireAdmin();
  if (!isValidCollection(collection)) throw new Error("قسم غير صالح");

  const items = listItems(collection);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return;

  const swapWith = direction === "up" ? index - 1 : index + 1;
  if (swapWith < 0 || swapWith >= items.length) return;

  const ids = items.map((item) => item.id);
  [ids[index], ids[swapWith]] = [ids[swapWith], ids[index]];
  reorderItems(collection, ids);
  revalidateCollection(collection);
  redirect(`/admin/${collection}`);
}

export async function updateSettingsAction(formData: FormData) {
  await requireAdmin();
  const values: Record<string, string> = {};
  for (const key of ALL_SETTINGS_KEYS) {
    const value = formData.get(key);
    if (value !== null) {
      values[key] = value.toString();
    }
  }
  setSettings(values);
  revalidatePath("/", "layout");
  redirect("/admin/settings?saved=1");
}

export async function changePasswordAction(formData: FormData) {
  const username = await requireAdmin();
  const currentPassword = formData.get("currentPassword")?.toString() ?? "";
  const newPassword = formData.get("newPassword")?.toString() ?? "";
  const confirmPassword = formData.get("confirmPassword")?.toString() ?? "";

  if (newPassword !== confirmPassword) {
    redirect("/admin/account?error=" + encodeURIComponent("كلمتا المرور الجديدتان غير متطابقتين"));
  }

  const result = changePassword(username, currentPassword, newPassword);
  if (!result.ok) {
    redirect("/admin/account?error=" + encodeURIComponent(result.error || "خطأ"));
  }
  redirect("/admin/account?saved=1");
}

export async function markMessageReadAction(id: string) {
  await requireAdmin();
  markMessageRead(id);
  revalidatePath("/admin/messages");
}

export async function deleteMessageAction(id: string) {
  await requireAdmin();
  deleteMessage(id);
  revalidatePath("/admin/messages");
}

export async function getItemOr404(collection: string, id: string) {
  await requireAdmin();
  if (!isValidCollection(collection)) return null;
  return getItem(collection, id);
}
