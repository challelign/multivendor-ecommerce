import type { CollectionBeforeChangeHook } from "payload";
import type { Product } from "../payload-types";

// Field names as used by the custom components and collection schema
const VARIANTS_FIELD = "variantsData";
const SPECS_FIELD = "specificationsData";

/**
 * Lightweight validation for products.
 * - specifications and variants are now json fields; the custom UI components
 *   own their structure completely, so we only do minimal sanity checks.
 * - Validates duplicate SKUs within this product.
 * - Does NOT validate attribute IDs against the subcategory to avoid stale-ID crashes.
 */
export const validateProductAttributes: CollectionBeforeChangeHook<
  Product
> = async ({ data }) => {
  // Validate variant SKU uniqueness within this product only
  const variants = Array.isArray((data as any).variantsData)
    ? (data as any).variantsData
    : [];

  if (variants.length > 0) {
    const seenSkus = new Set<string>();
    for (const variant of variants) {
      if (!variant || typeof variant !== "object") continue;
      const sku = (variant as any).sku;
      if (!sku) continue; // SKU is optional at schema level; UI enforces it
      if (seenSkus.has(sku)) {
        throw new Error(
          `Duplicate SKU within this product: "${sku}". Each variant must have a unique SKU.`,
        );
      }
      seenSkus.add(sku);
    }
  }

  return data;
};
