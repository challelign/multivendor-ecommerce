import { updateMediaAltTexts } from "@/services/product/media/updateMediaAltTexts";
import type { CollectionAfterChangeHook } from "payload";

/**
 * Automagically syncs product names to their linked images' alt text.
 * Runs on Product create and update.
 */
export const autoGenerateMediaAlt: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  operation,
  req,
}) => {
  // ✅ Only run on create/update
  if (operation !== "create" && operation !== "update") {
    return doc;
  }

  // ✅ Optimization: skip if core identifying fields haven't changed
  const isImageUnchanged =
    JSON.stringify(doc.image) === JSON.stringify(previousDoc?.image);
  const isNameUnchanged =
    JSON.stringify(doc.name) === JSON.stringify(previousDoc?.name);

  if (operation === "update" && isImageUnchanged && isNameUnchanged) {
    return doc;
  }

  // Delegate the heavy lifting to the media service
  await updateMediaAltTexts({
    image: doc.image,
    name: doc.name,
    req,
  });

  return doc;
};
