import { getId } from "./helpers";

export const validateCategory = async ({ data, req }: any) => {
  const { payload } = req;

  if (!data.category || !data.subcategory) return;

  const categoryId = getId(data.category);
  const subcategoryId = getId(data.subcategory);

  if (!categoryId || !subcategoryId) return;

  const subcategory = await payload.findByID({
    collection: "categories",
    id: subcategoryId,
    depth: 0,
  });

  const parentId = getId(subcategory.parent);

  if (parentId !== categoryId) {
    throw new Error(
      "Invalid subcategory: does not belong to selected category",
    );
  }
};
