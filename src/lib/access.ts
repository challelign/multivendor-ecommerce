import { ClientUser } from "payload";
import type { User } from "@/payload-types";

import { FieldAccess } from "payload";

export const isSuperAdmin = (user: User | ClientUser | null) => {
  return Boolean(user?.roles?.includes("super-admin"));
};

export const isUnpaid: FieldAccess = ({ data, doc }) => {
  // console.log("[isUnpaid] check", { hasData: !!data, hasDoc: !!doc });

  // In the admin UI, 'doc' usually contains the existing record.
  // In an update request, 'data' contains the incoming changes.
  const payment = data?.payment || doc?.payment;

  return !payment;
};
