"use server";

import { createMessage } from "@/lib/messages";

export interface ContactFormState {
  status: "idle" | "success" | "error";
  message: string;
}

export async function submitContactMessage(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = formData.get("name")?.toString().trim() ?? "";
  const phone = formData.get("phone")?.toString().trim() ?? "";
  const email = formData.get("email")?.toString().trim() ?? "";
  const message = formData.get("message")?.toString().trim() ?? "";

  if (!name || !phone || !message) {
    return {
      status: "error",
      message: "الرجاء تعبئة الاسم ورقم الجوال والرسالة.",
    };
  }

  createMessage({ name, phone, email, message });

  return {
    status: "success",
    message: "تم إرسال رسالتك بنجاح، سيتواصل معك فريقنا في أقرب وقت.",
  };
}
