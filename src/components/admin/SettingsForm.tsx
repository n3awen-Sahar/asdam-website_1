"use client";

import { useTransition } from "react";
import type { SettingsGroup } from "@/lib/settings-schema";
import ImageField from "./ImageField";

interface Props {
  groups: SettingsGroup[];
  values: Record<string, string>;
  action: (formData: FormData) => Promise<void>;
  saved?: boolean;
}

export default function SettingsForm({ groups, values, action, saved }: Props) {
  const [pending, startTransition] = useTransition();

  return (
    <form
      action={(formData) => startTransition(() => action(formData))}
      className="space-y-10"
    >
      {saved && (
        <p className="rounded-xl bg-teal-soft px-4 py-2.5 text-sm font-bold text-teal-deep">
          تم حفظ التغييرات بنجاح.
        </p>
      )}

      {groups.map((group) => (
        <fieldset key={group.id} className="rounded-2xl border border-line bg-white p-6">
          <legend className="px-1 text-base font-extrabold text-ink">
            {group.label}
          </legend>
          <p className="mb-5 mt-1 text-xs text-text-mute">{group.description}</p>

          <div className="grid gap-5 sm:grid-cols-2">
            {group.fields.map((field) => {
              const defaultValue = values[field.key] ?? "";
              const isWide = field.type === "textarea" || field.type === "image";

              return (
                <div key={field.key} className={isWide ? "sm:col-span-2" : ""}>
                  {field.type === "image" ? (
                    <ImageField
                      name={field.key}
                      label={field.label}
                      defaultValue={defaultValue}
                    />
                  ) : field.type === "textarea" ? (
                    <div>
                      <label className="mb-1.5 block text-sm font-bold text-ink">
                        {field.label}
                      </label>
                      <textarea
                        name={field.key}
                        defaultValue={defaultValue}
                        rows={3}
                        className="focus-ring w-full rounded-xl border border-line bg-paper px-4 py-2.5 text-sm"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="mb-1.5 block text-sm font-bold text-ink">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        name={field.key}
                        defaultValue={defaultValue}
                        className="focus-ring w-full rounded-xl border border-line bg-paper px-4 py-2.5 text-sm"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </fieldset>
      ))}

      <button
        type="submit"
        disabled={pending}
        className="focus-ring rounded-full bg-teal px-8 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-teal-deep disabled:opacity-60"
      >
        {pending ? "جارٍ الحفظ..." : "حفظ كل التغييرات"}
      </button>
    </form>
  );
}
