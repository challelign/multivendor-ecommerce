import { getId, normalizeKeyValueArray } from "./helpers";

export const validateSpecifications = async ({ data, req }: any) => {
  const { payload } = req;

  if (!data.subcategory) return;

  const subcategoryId = getId(data.subcategory);

  const category = await payload.findByID({
    collection: "categories",
    id: subcategoryId,
    depth: 1,
  });

  let specsObj: Record<string, string> = {};

  if (Array.isArray(data.specificationsData)) {
    specsObj = normalizeKeyValueArray(
      data.specificationsData,
      "attribute",
      "value",
    );
  } else if (typeof data.specificationsData === "object") {
    specsObj = data.specificationsData;
  }

  // ✅ overwrite normalized structure
  data.specificationsData = specsObj;

  // ✅ required check
  if (Array.isArray(category.attributes)) {
    for (const attr of category.attributes) {
      if (attr?.required) {
        if (!specsObj[attr.id]?.trim()) {
          throw new Error(`Missing required specification: ${attr.name}`);
        }
      }
    }
  }
};
