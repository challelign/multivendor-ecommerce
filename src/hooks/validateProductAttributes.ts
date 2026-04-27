import type { CollectionBeforeChangeHook } from "payload";
import type { Product } from "../payload-types";
import { validateCategory } from "@/services/product/validation/validateCategory";
import { validateSpecifications } from "@/services/product/validation/validateSpecifications";
import { validateVariants } from "@/services/product/validation/validateVariants";

export const validateProductAttributes: CollectionBeforeChangeHook<
  Product
> = async (args) => {
  // ✅ Run modular validations
  await validateCategory(args);
  await validateSpecifications(args);
  await validateVariants(args);

  return args.data;
};
