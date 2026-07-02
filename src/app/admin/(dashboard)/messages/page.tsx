import { listMessages } from "@/lib/messages";
import { deleteMessageAction, markMessageReadAction } from "../../actions";
import DeleteItemButton from "@/components/admin/DeleteItemButton";

export const dynamic = "force-dynamic";

function formatDate(iso: string) {
  return new Date(iso.replace(" ", "T") + "Z").toLocaleString("ar-SA", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function MessagesPage() {
  const messages = listMessages();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink">رسائل التواصل</h1>
      <p className="mt-1 text-sm text-text-mute">
        الرسائل المرسلة من نموذج «تواصل معنا» في الموقع.
      </p>

      <div className="mt-8 space-y-4">
        {messages.length === 0 && (
          <p className="rounded-2xl border border-line bg-white p-8 text-center text-sm text-text-mute">
            لا توجد رسائل بعد.
          </p>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={`rounded-2xl border p-5 ${
              m.isRead ? "border-line bg-white" : "border-teal bg-teal-soft/40"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-bold text-ink">
                  {m.name}
                  {!m.isRead && (
                    <span className="mr-2 rounded-full bg-teal px-2 py-0.5 text-[10px] font-bold text-white">
                      جديدة
                    </span>
                  )}
                </p>
                <p className="mt-1 font-mono text-xs text-text-mute" dir="ltr">
                  {m.phone} {m.email && `· ${m.email}`}
                </p>
              </div>
              <p className="font-mono text-xs text-text-mute">{formatDate(m.createdAt)}</p>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-text">
              {m.message}
            </p>
            <div className="mt-4 flex items-center gap-2">
              {!m.isRead && (
                <form action={markMessageReadAction.bind(null, m.id)}>
                  <button
                    type="submit"
                    className="focus-ring rounded-lg bg-teal px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-deep"
                  >
                    تحديد كمقروءة
                  </button>
                </form>
              )}
              <a
                href={`https://wa.me/${m.phone.replace(/[^\d]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring rounded-lg px-3 py-1.5 text-xs font-bold text-teal-deep hover:bg-teal-soft"
              >
                رد عبر واتساب
              </a>
              <DeleteItemButton
                action={deleteMessageAction.bind(null, m.id)}
                confirmText="حذف هذه الرسالة نهائيًا؟"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
