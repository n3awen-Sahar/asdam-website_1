import { notFound } from "next/navigation";
import { COLLECTIONS, isValidCollection } from "@/lib/collections";
import { getItem } from "@/lib/content";
import { updateItemAction } from "../../../actions";
import ItemForm from "@/components/admin/ItemForm";

export const dynamic = "force-dynamic";

export default async function EditItemPage({
  params,
}: {
  params: Promise<{ collection: string; id: string }>;
}) {
  const { collection, id } = await params;
  if (!isValidCollection(collection)) notFound();

  const schema = COLLECTIONS[collection];
  const item = getItem(collection, id);
  if (!item) notFound();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink">
        تعديل {schema.labelSingular}
      </h1>
      <div className="mt-8">
        <ItemForm
          fields={schema.fields}
          defaultValues={item.data}
          action={updateItemAction.bind(null, collection, id)}
          submitLabel="حفظ التعديلات"
          cancelHref={`/admin/${collection}`}
        />
      </div>
    </div>
  );
}
