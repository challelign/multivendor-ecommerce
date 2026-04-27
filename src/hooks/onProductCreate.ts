import type { CollectionAfterChangeHook } from "payload";
import type { Product } from "../payload-types";
import { fulfillFreePlan } from "@/services/product/fulfillFreePlan";

export const onProductCreate: CollectionAfterChangeHook<Product> = async ({
  doc,
  operation,
  req,
}) => {
  // ✅ Only run on initial creation
  if (operation !== "create") return doc;

  req.payload.logger.info(
    `[Product Hook] New product created: ${doc.id} - ${doc.name}`,
  );

  // ✅ Extract logic to service for better maintenance and recursion safety
  await fulfillFreePlan(doc, req);

  return doc;
};
