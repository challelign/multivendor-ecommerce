import { CollectionBeforeChangeHook } from "payload";
import { Category, Tag } from "@/payload-types";

/**
 * Hook to populate searchable text and weighted keywords for products.
 * Also flattens attribute specifications for easier filtering.
 *
 * Optimized Version:
 * - Uses batch fetching for tags.
 * - Uses local cache to avoid redundant DB calls for relations.
 * - Normalizes text and deduplicates keywords with highest weights.
 */
export const populateSearchAndAttributes: CollectionBeforeChangeHook = async ({
  data,
  req,
}) => {
  const { payload, locale } = req;
  type CollectionSlug = "tags" | "categories" | "locations" | "attributes";

  // -----------------------------
  // 🔹 Utility: Normalize Text
  // -----------------------------
  const normalize = (text?: string) =>
    text
      ?.toLowerCase()
      .replace(/[^\w\s]/g, "") // remove special chars
      .trim();

  // -----------------------------
  // 🔹 Utility: Extract Words
  // -----------------------------
  const extractWords = (text?: string) =>
    normalize(text)
      ?.split(/\s+/)
      .filter((w) => w.length > 2) || [];

  // -----------------------------
  // 🔹 Cache (avoid duplicate DB calls)
  // -----------------------------
  const cache = new Map<string, any>();

  const getCached = async (collection: CollectionSlug, id: string) => {
    const key = `${collection}_${id}`;
    if (cache.has(key)) return cache.get(key);

    const doc = await payload.findByID({
      collection,
      id,
      locale,
    });

    cache.set(key, doc);
    return doc;
  };

  // -----------------------------
  // 🔹 Batch Fetch Tags
  // -----------------------------
  let tagsData: Tag[] = [];

  if (Array.isArray(data.tags) && data.tags.length > 0) {
    const tagIDs = data.tags.map((t: any) =>
      typeof t === "object" ? t.id : t,
    );

    const result = await payload.find({
      collection: "tags",
      where: {
        id: {
          in: tagIDs,
        },
      },
      limit: tagIDs.length,
      locale,
    });

    tagsData = result.docs;
  }

  // -----------------------------
  // 🔹 Fetch Single Relations
  // -----------------------------
  const categoryData = data.category
    ? typeof data.category === "object"
      ? data.category
      : await getCached("categories", data.category)
    : null;

  const subcategoryData = data.subcategory
    ? typeof data.subcategory === "object"
      ? data.subcategory
      : await getCached("categories", data.subcategory)
    : null;

  const locationData = data.location
    ? typeof data.location === "object"
      ? data.location
      : await getCached("locations", data.location)
    : null;

  const cityData = data.city
    ? typeof data.city === "object"
      ? data.city
      : await getCached("locations", data.city)
    : null;

  // -----------------------------
  // 🔹 Flatten Attributes
  // -----------------------------
  const specSearchParts: string[] = [];
  const flattened: { value: string }[] = [];

  if (Array.isArray(data.specificationsData)) {
    for (const spec of data.specificationsData) {
      if (!spec.attribute || !spec.value) continue;

      const attrDoc =
        typeof spec.attribute === "object"
          ? spec.attribute
          : await getCached("attributes", spec.attribute);

      if (!attrDoc?.name) continue;

      const combined = `${attrDoc.name}:${spec.value}`;
      flattened.push({ value: normalize(combined)! });

      specSearchParts.push(attrDoc.name, spec.value);
    }
  }

  data.attributesFlattened = flattened;

  // -----------------------------
  // 🔹 Build searchText
  // -----------------------------
  const parts = [
    data.name,
    data.description,
    tagsData.map((t) => t.name).join(" "),
    categoryData?.name,
    subcategoryData?.name,
    locationData?.name,
    cityData?.name,
    ...specSearchParts,
  ];

  data.searchText = normalize(parts.filter(Boolean).join(" "));

  // -----------------------------
  // 🔹 Build Weighted Keywords (Deduplicated)
  // -----------------------------
  const keywordMap = new Map<string, number>();

  const addKeywords = (text: string | undefined, weight: number) => {
    const words = extractWords(text);

    words.forEach((word) => {
      const existing = keywordMap.get(word) || 0;
      keywordMap.set(word, Math.max(existing, weight));
    });
  };

  // Apply weights
  addKeywords(data.name, 3);
  addKeywords(data.description, 2);
  tagsData.forEach((t) => addKeywords(t.name, 1.5));
  addKeywords(categoryData?.name, 1);
  addKeywords(subcategoryData?.name, 1);
  addKeywords(locationData?.name, 1);
  addKeywords(cityData?.name, 1);
  specSearchParts.forEach((val) => addKeywords(val, 1));

  // Convert to array & limit size
  data.searchKeywords = Array.from(keywordMap.entries())
    .map(([keyword, weight]) => ({ keyword, weight }))
    .slice(0, 60); // prevent huge payload

  return data;
};
