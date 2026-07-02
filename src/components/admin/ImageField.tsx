"use client";

import { useRef, useState } from "react";
import Image from "next/image";

interface Props {
  name: string;
  label: string;
  defaultValue?: string;
}

export default function ImageField({ name, label, defaultValue }: Props) {
  const [value, setValue] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setUploading(true);
    setError("");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "فشل رفع الصورة");
      setValue(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "فشل رفع الصورة");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <label className="mb-1.5 block text-sm font-bold text-ink">{label}</label>
      <div className="flex items-center gap-4">
        <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-paper">
          {value ? (
            <div className="relative h-full w-full">
              <Image src={value} alt="" fill className="object-cover" />
            </div>
          ) : (
            <span className="text-xs text-text-mute">لا توجد صورة</span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="focus-ring text-sm"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
          {uploading && <p className="text-xs text-teal-deep">جارٍ الرفع...</p>}
          {error && <p className="text-xs text-red-600">{error}</p>}
          {value && (
            <button
              type="button"
              onClick={() => {
                setValue("");
                if (inputRef.current) inputRef.current.value = "";
              }}
              className="focus-ring w-fit text-xs font-bold text-red-600 hover:underline"
            >
              إزالة الصورة
            </button>
          )}
        </div>
      </div>
      <input type="hidden" name={name} value={value} />
    </div>
  );
}
