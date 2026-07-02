"use client";

import { useActionState } from "react";
import { submitContactMessage, ContactFormState } from "@/app/(site)/contact/actions";

const initialState: ContactFormState = { status: "idle", message: "" };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContactMessage,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-bold text-ink">
            الاسم *
          </label>
          <input
            id="name"
            name="name"
            required
            className="focus-ring w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-bold text-ink">
            رقم الجوال *
          </label>
          <input
            id="phone"
            name="phone"
            dir="ltr"
            required
            className="focus-ring w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm"
          />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-ink">
          البريد الإلكتروني
        </label>
        <input
          id="email"
          name="email"
          type="email"
          dir="ltr"
          className="focus-ring w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-bold text-ink">
          الرسالة *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="focus-ring w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm"
        />
      </div>

      {state.status !== "idle" && (
        <p
          className={`rounded-xl px-4 py-2.5 text-sm font-bold ${
            state.status === "success"
              ? "bg-teal-soft text-teal-deep"
              : "bg-red-50 text-red-600"
          }`}
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="focus-ring w-full rounded-full bg-teal px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-teal-deep disabled:opacity-60 sm:w-auto"
      >
        {pending ? "جارٍ الإرسال..." : "إرسال الرسالة"}
      </button>
    </form>
  );
}
