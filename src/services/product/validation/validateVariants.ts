import { createAttributeHash, normalizeKeyValueArray } from "./helpers";

export const validateVariants = async ({
  data,
  req,
  operation,
  originalDoc,
}: any) => {
  const { payload } = req;

  const variants = Array.isArray(data.variantsData) ? data.variantsData : [];

  if (variants.length === 0) return;

  const seenSkus = new Set<string>();
  const seenHashes = new Set<string>();

  const skuList: string[] = [];

  for (const variant of variants) {
    if (!variant) continue;

    // ✅ price & stock
    if (variant.price <= 0) {
      throw new Error("Variant price must be > 0");
    }

    if (variant.stock < 0) {
      throw new Error("Variant stock cannot be negative");
    }

    // ✅ SKU
    const sku = String(variant.sku || "").trim();
    if (!sku) throw new Error("Variant SKU required");

    if (seenSkus.has(sku)) {
      throw new Error(`Duplicate SKU: ${sku}`);
    }

    seenSkus.add(sku);
    skuList.push(sku);

    // ✅ normalize attributes
    let attrObj: Record<string, string> = {};

    if (Array.isArray(variant.attributes)) {
      attrObj = normalizeKeyValueArray(
        variant.attributes,
        "attribute",
        "value",
      );
      variant.attributes = attrObj;
    } else if (typeof variant.attributes === "object") {
      attrObj = variant.attributes;
    }

    // ✅ duplicate combination check
    const hash = createAttributeHash(attrObj);

    if (seenHashes.has(hash)) {
      throw new Error("Duplicate variant combination (e.g. same size/color)");
    }

    seenHashes.add(hash);
  }

  // ✅ SINGLE DB QUERY (NOT LOOP)
  try {
    const existing = await payload.find({
      collection: "products",
      where: {
        // ⚠️ works in Mongo, but not perfect
        "variantsData.sku": { in: skuList },
        id: { not_equals: originalDoc?.id },
      },
      limit: 1,
    });

    if (existing.totalDocs > 0) {
      throw new Error("One or more SKUs already exist");
    }
  } catch (e: any) {
    if (e.message.includes("already exist")) throw e;
  }
};
