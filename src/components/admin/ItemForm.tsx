"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { FieldSchema } from "@/lib/collections";
import ImageField from "./ImageField";

interface Props {
  fields: FieldSchema[];
  defaultValues?: Record<string, string>;
  action: (formData: FormData) => Promise<void>;
  submitLabel: string;
  cancelHref: string;
}

export default function ItemForm({
  fields,
  defaultValues,
  action,
  submitLabel,
  cancelHref,
}: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <form
      action={(formData) => startTransition(() => action(formData))}
      className="max-w-2xl space-y-5"
    >
      {fields.map((field) => {
        const defaultValue = defaultValues?.[field.key] ?? "";
        if (field.type === "image") {
          return (
            <ImageField
              key={field.key}
              name={field.key}
              label={field.label}
              defaultValue={defaultValue}
            />
          );
        }
        if (field.type === "textarea") {
          return (
            <div key={field.key}>
              <label className="mb-1.5 block text-sm font-bold text-ink">
                {field.label}
              </label>
              <textarea
                name={field.key}
                defaultValue={defaultValue}
                required={field.required}
                placeholder={field.placeholder}
                rows={4}
                className="focus-ring w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm"
              />
              {field.help && (
                <p className="mt-1 text-xs text-text-mute">{field.help}</p>
              )}
            </div>
          );
        }
        return (
          <div key={field.key}>
            <label className="mb-1.5 block text-sm font-bold text-ink">
              {field.label}
            </label>
            <input
              type="text"
              name={field.key}
              defaultValue={defaultValue}
              required={field.required}
              placeholder={field.placeholder}
              className="focus-ring w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm"
            />
            {field.help && (
              <p className="mt-1 text-xs text-text-mute">{field.help}</p>
            )}
          </div>
        );
      })}

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="focus-ring rounded-full bg-teal px-6 py-2.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-teal-deep disabled:opacity-60"
        >
          {pending ? "جارٍ الحفظ..." : submitLabel}
        </button>
        <button
          type="button"
          onClick={() => router.push(cancelHref)}
          className="focus-ring rounded-full border border-line px-6 py-2.5 text-sm font-bold text-text-mute hover:bg-paper"
        >
          إلغاء
        </button>
      </div>
    </form>
  );
}
