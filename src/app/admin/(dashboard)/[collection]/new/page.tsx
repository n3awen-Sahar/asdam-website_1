import { notFound } from "next/navigation";
import { COLLECTIONS, isValidCollection } from "@/lib/collections";
import { createItemAction } from "../../../actions";
import ItemForm from "@/components/admin/ItemForm";

export const dynamic = "force-dynamic";

export default async function NewItemPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  if (!isValidCollection(collection)) notFound();

  const schema = COLLECTIONS[collection];

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink">
        إضافة {schema.labelSingular}
      </h1>
      <div className="mt-8">
        <ItemForm
          fields={schema.fields}
          action={createItemAction.bind(null, collection)}
          submitLabel="إضافة"
          cancelHref={`/admin/${collection}`}
        />
      </div>
    </div>
  );
}
