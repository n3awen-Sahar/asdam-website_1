import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { COLLECTIONS, isValidCollection } from "@/lib/collections";
import { listItems } from "@/lib/content";
import { deleteItemAction, moveItemAction } from "../../actions";
import DeleteItemButton from "@/components/admin/DeleteItemButton";

export const dynamic = "force-dynamic";

export default async function CollectionListPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  if (!isValidCollection(collection)) notFound();

  const schema = COLLECTIONS[collection];
  const items = listItems(collection);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">{schema.label}</h1>
          <p className="mt-1 text-sm text-text-mute">{schema.description}</p>
        </div>
        <Link
          href={`/admin/${collection}/new`}
          className="focus-ring rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-deep"
        >
          + إضافة {schema.labelSingular}
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-white">
        {items.length === 0 && (
          <p className="p-8 text-center text-sm text-text-mute">
            لا توجد عناصر بعد. اضغط «إضافة {schema.labelSingular}» للبدء.
          </p>
        )}
        <ul className="divide-y divide-line">
          {items.map((item, index) => (
            <li key={item.id} className="flex items-center gap-4 p-4">
              {schema.imageField && item.data[schema.imageField] ? (
                <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-paper">
                  <Image
                    src={item.data[schema.imageField]}
                    alt=""
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="h-14 w-20 shrink-0 rounded-lg bg-paper" />
              )}

              <div className="min-w-0 flex-1">
                <p className="truncate font-bold text-ink">
                  {item.data[schema.titleField] || "(بدون عنوان)"}
                </p>
                {schema.subtitleField && item.data[schema.subtitleField] && (
                  <p className="truncate text-sm text-text-mute">
                    {item.data[schema.subtitleField]}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <form action={moveItemAction.bind(null, collection, item.id, "up")}>
                  <button
                    type="submit"
                    disabled={index === 0}
                    aria-label="نقل لأعلى"
                    className="focus-ring rounded-lg p-2 text-text-mute hover:bg-paper disabled:opacity-30"
                  >
                    ↑
                  </button>
                </form>
                <form action={moveItemAction.bind(null, collection, item.id, "down")}>
                  <button
                    type="submit"
                    disabled={index === items.length - 1}
                    aria-label="نقل لأسفل"
                    className="focus-ring rounded-lg p-2 text-text-mute hover:bg-paper disabled:opacity-30"
                  >
                    ↓
                  </button>
                </form>
                <Link
                  href={`/admin/${collection}/${item.id}`}
                  className="focus-ring rounded-lg px-2.5 py-1.5 text-xs font-bold text-teal-deep hover:bg-teal-soft"
                >
                  تعديل
                </Link>
                <DeleteItemButton
                  action={deleteItemAction.bind(null, collection, item.id)}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
