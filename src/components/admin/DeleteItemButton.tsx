"use client";

interface Props {
  action: () => Promise<void>;
  confirmText?: string;
}

export default function DeleteItemButton({ action, confirmText }: Props) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(confirmText || "هل أنت متأكد من الحذف؟ لا يمكن التراجع.")) {
          e.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        className="focus-ring rounded-lg px-2.5 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
      >
        حذف
      </button>
    </form>
  );
}
