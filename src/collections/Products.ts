import type { CollectionConfig } from "payload";
import { validateProductAttributes } from "../hooks/validateProductAttributes";
import { onProductCreate } from "../hooks/onProductCreate";
import { autoGenerateMediaAlt } from "../hooks/autoGenerateMediaAlt";
import { populateSearchAndAttributes } from "./hooks/populateSearchAndAttributes";
import { isSuperAdmin, isUnpaid } from "@/lib/access";
import { Tenant, User } from "@/payload-types";

export const Products: CollectionConfig = {
  slug: "products",
  access: {
    read: () => true,
    create: ({ req }) => {
      if (isSuperAdmin(req.user)) {
        return true;
      }
      const tenant = req.user?.tenants?.[0]?.tenant as Tenant;
      const user = req.user as User;
      if (!tenant) {
        return false;
      }
      return Boolean(user?._verified); // The user must be verified to create a product
    },
    delete: ({ req }) => isSuperAdmin(req.user),
  },
  indexes: [
    {
      fields: ["category", "price", "expiryDate"],
    },
    {
      fields: ["tags", "price"],
    },
    {
      fields: ["location", "createdAt"],
    },
    {
      fields: ["searchText"],
    },
  ],
  admin: {
    useAsTitle: "name",
    description: "You must verify your account before creating products",

    defaultColumns: [
      "name",
      "price",
      "description",
      "category",
      "pricingPlan",
      "paymentStatus",
      "specificationsData",
    ],
  },
  labels: {
    singular: {
      en: "Product",
      am: "ምርት",
    },
    plural: {
      en: "Products",
      am: "ምርቶች",
    },
  },
  hooks: {
    beforeChange: [validateProductAttributes, populateSearchAndAttributes],
    afterChange: [onProductCreate, autoGenerateMediaAlt], //onProductCreate->If pricing plan is free, set expiry date immediately based on the pricing pan day
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: {
            en: "Basic Info (1)",
            am: "መሰረታዊ መረጃ (1)",
          },
          fields: [
            {
              type: "row",
              fields: [
                {
                  name: "name",
                  label: {
                    en: "Write best title for your products",
                    am: "ለምርትዎ ምርጥ ርዕስ ይጻፉ",
                  },
                  type: "text",
                  required: true,
                  localized: true,
                  admin: {
                    width: "50%",
                    components: {
                      Label: "@/components/admin/LocalizedLabel#default",
                    },
                  },
                },
                {
                  name: "price",
                  label: {
                    en: "Price",
                    am: "ዋጋ",
                  },
                  type: "number",
                  required: true,
                  index: true,
                  admin: {
                    description: {
                      en: "Price in ETB",
                      am: "ዋጋ በኢትዮጵያ ብር",
                    },
                    width: "50%",
                    components: {
                      Label: "@/components/admin/LocalizedLabel#default",
                      Description:
                        "@/components/admin/LocalizedDescription#default",
                    },
                    // components: {
                    //   Cell: "@/components/admin/PriceCell#default",
                    //   Field: "@/components/admin/PriceInputField#default",
                    // },
                  },
                },
              ],
            },
            {
              name: "description",
              label: {
                en: "Describe your product in detail that helps buyers can love it",
                am: "ገዢዎች እንዲወዱት ምርትዎን በዝርዝር ይግለጹ",
              },
              type: "textarea",
              required: true,
              localized: true,
              admin: {
                components: {
                  Label: "@/components/admin/LocalizedLabel#default",
                },
              },
            },
            {
              type: "row",
              fields: [
                {
                  name: "category",
                  label: {
                    en: "Category",
                    am: "ምድብ",
                  },
                  type: "relationship",
                  relationTo: "categories",
                  hasMany: false,
                  required: true,
                  index: true,
                  admin: {
                    width: "50%",
                    allowEdit: false,
                    allowCreate: false,
                    components: {
                      Label: "@/components/admin/LocalizedLabel#default",
                    },
                  },
                  filterOptions: {
                    parent: {
                      exists: false,
                    },
                  },
                },
                {
                  name: "subcategory",
                  label: {
                    en: "Subcategory",
                    am: "ንዑስ ምድብ",
                  },
                  type: "relationship",
                  relationTo: "categories",
                  hasMany: false,
                  index: true,
                  // required: true,
                  admin: {
                    width: "50%",
                    allowEdit: false,
                    allowCreate: false,
                    condition: (data) => Boolean(data?.category),
                    components: {
                      Label: "@/components/admin/LocalizedLabel#default",
                    },
                  },
                  filterOptions: ({ data }) => {
                    if (!data?.category) {
                      return {
                        id: {
                          exists: false,
                        },
                      } as any;
                    }
                    return {
                      parent: {
                        equals:
                          typeof data.category === "string"
                            ? data.category
                            : (data.category as any).id,
                      },
                    } as any;
                  },
                },
              ],
            },
            // this value need to be in better display
            // [{"attribute":"69ac79a187478f2e554394cb","value":"i7"},{"attribute":"69ac79a187478f2e554394bb","valu…
            {
              name: "specificationsData",
              label: {
                en: "Specifications",
                am: "ዝርዝር መግለጫዎች",
              },
              type: "json",
              admin: {
                components: {
                  Cell: "@/components/admin/JSONAttributesCell#default",
                  Field: "@/components/admin/DynamicAttributes#default",
                  Label: "@/components/admin/LocalizedLabel#default",
                },
              },
            },
            {
              name: "variantsData",
              label: {
                en: "Variants",
                am: "አይነቶች",
              },
              type: "json",
              admin: {
                components: {
                  Cell: "@/components/admin/JSONAttributesCell#default",
                  Field: "@/components/admin/DynamicVariants#default",
                  Label: "@/components/admin/LocalizedLabel#default",
                },
              },
            },
          ],
        },
        {
          label: {
            en: "Media (2)",
            am: "ሚዲያ (2)",
          },
          fields: [
            {
              type: "row",
              fields: [
                {
                  name: "image",
                  type: "upload",
                  relationTo: "media",
                  hasMany: true,
                  minRows: 2,
                  maxRows: 5,
                  label: {
                    en: "Images",
                    am: "ምስሎች",
                  },
                  admin: {
                    width: "50%",
                    description: {
                      en: "Upload 2-5 images (max 3MB each)",
                      am: "ከ 2-5 ምስሎችን ይስቀሉ (እያንዳንዱ ቢበዛ 3MB)",
                    },
                    components: {
                      Label: "@/components/admin/LocalizedLabel#default",
                      Description:
                        "@/components/admin/LocalizedDescription#default",
                    },
                  },
                  validate: async (value, { req }) => {
                    if (!value) return true;
                    // If it's a new upload, we might not have the ID yet in some operations,
                    // but for existing/selected media, this works.
                    const ids = Array.isArray(value) ? value : [value];
                    const maxBytes = 3 * 1024 * 1024;
                    const { payload, locale } = req;
                    for (const id of ids) {
                      const mediaId =
                        typeof id === "string" ? id : (id as any).id;
                      try {
                        const media = await payload.findByID({
                          collection: "media",
                          id: mediaId,
                        });
                        if (media && (media as any).filesize > maxBytes) {
                          const fileName = (media as any).filename;
                          if (locale === "am") {
                            return `ምስል "${fileName}" ከ 3MB የክብደት ገደብ በላይ ነው።`;
                          }
                          return `Image "${fileName}" exceeds the 3MB size limit.`;
                        }
                      } catch (err) {
                        // Media might not be found if it's currently being uploaded
                        continue;
                      }
                    }
                    return true;
                  },
                },
                {
                  name: "refundPolicy",
                  label: {
                    en: "Refund Policy",
                    am: "የገንዘብ ተመላሽ ፖሊሲ",
                  },
                  type: "select",
                  options: [
                    "30-day",
                    "14-day",
                    "7-day",
                    "3-day",
                    "1-day",
                    "no-refunds",
                  ],
                  defaultValue: "no-refunds",
                  admin: {
                    width: "50%",
                    components: {
                      Label: "@/components/admin/LocalizedLabel#default",
                    },
                  },
                },
              ],
            },
            {
              type: "row",
              fields: [
                {
                  name: "location",
                  label: {
                    en: "Location",
                    am: "ቦታ",
                  },
                  type: "relationship",
                  relationTo: "locations",
                  hasMany: false,
                  required: true,
                  index: true,
                  admin: {
                    width: "50%",
                    allowEdit: false,
                    allowCreate: false,
                    components: {
                      Label: "@/components/admin/LocalizedLabel#default",
                    },
                  },
                  filterOptions: {
                    parent: {
                      exists: false,
                    },
                  },
                },
                {
                  name: "city",
                  label: {
                    en: "City",
                    am: "ከተማ",
                  },
                  type: "relationship",
                  relationTo: "locations",
                  hasMany: false,
                  index: true,
                  // required: true,
                  admin: {
                    width: "50%",
                    allowEdit: false,
                    allowCreate: false,
                    condition: (data) => Boolean(data?.location),
                    description: {
                      en: "Select city based on location",
                      am: "በቦታው ላይ በመመስረት ከተማ ይምረጡ",
                    },
                    components: {
                      Label: "@/components/admin/LocalizedLabel#default",
                      Description:
                        "@/components/admin/LocalizedDescription#default",
                    },
                  },
                  filterOptions: ({ data }) => {
                    if (!data?.location) {
                      return {
                        id: {
                          exists: false,
                        },
                      } as any;
                    }
                    return {
                      parent: {
                        equals:
                          typeof data.location === "string"
                            ? data.location
                            : (data.location as any).id,
                      },
                    } as any;
                  },
                },
              ],
            },
            {
              name: "tags",
              label: {
                en: "Tags",
                am: "መለያዎች",
              },
              type: "relationship",
              relationTo: "tags",
              required: true,
              hasMany: true,
              index: true,
              admin: {
                allowEdit: false,
                allowCreate: false,
                components: {
                  Label: "@/components/admin/LocalizedLabel#default",
                },
              },
            },
          ],
        },

        {
          label: {
            en: "Pricing and Plans (3)",
            am: "የዋጋ አሰጣጥ እና እቅዶች (3)",
          },
          fields: [
            {
              name: "pricingPlan",
              label: {
                en: "Pricing Plan",
                am: "የዋጋ አሰጣጥ እቅድ",
              },
              type: "relationship",
              relationTo: "pricing-plans",
              required: true,
              hasMany: false,
              filterOptions: {
                isActive: {
                  equals: true,
                },
              },
              admin: {
                allowEdit: false,
                allowCreate: false,
                description: {
                  en: "Select a pricing plan for this product listing",
                  am: "ለዚህ ምርት ዝርዝር የዋጋ እቅድ ይምረጡ",
                },
                components: {
                  Label: "@/components/admin/LocalizedLabel#default",
                  Description:
                    "@/components/admin/LocalizedDescription#default",
                },
              },
              access: {
                update: isUnpaid,
              },
            },
            {
              name: "payment",
              type: "relationship",
              relationTo: "payments",
              hasMany: false,
              label: {
                en: "Payment transaction Id",
                am: "የክፍያ ግብይት መለያ",
              },
              admin: {
                readOnly: true,
                allowEdit: false,
                allowCreate: false,
                hidden: true,
                position: "sidebar",
                description: {
                  en: "The payment associated with this product listing",
                  am: "ከዚህ የምርት ዝርዝር ጋር የተያያዘ ክፍያ",
                },
                components: {
                  Label: "@/components/admin/LocalizedLabel#default",
                  Description:
                    "@/components/admin/LocalizedDescription#default",
                },
              },
              access: {
                update: isUnpaid,
              },
            },

            // want to display only isActive is true

            {
              name: "listingPriceDisplay",
              type: "ui",
              admin: {
                disableListColumn: true,
                components: {
                  Field: "@/components/admin/PriceDisplay#default",
                },
              },
            },
          ],
        },
      ],
    },
    {
      name: "condition",
      label: {
        en: "Condition",
        am: "ሁኔታ",
      },
      type: "select",
      options: [
        { label: "New", value: "new" },
        { label: "Used", value: "used" },
      ],
      defaultValue: "new",
      index: true,
      admin: {
        position: "sidebar",
        components: {
          Label: "@/components/admin/LocalizedLabel#default",
        },
      },
    },
    {
      name: "status",
      label: {
        en: "Status",
        am: "ሁኔታ",
      },
      type: "select",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Active", value: "active" },
        { label: "Expired", value: "expired" },
      ],
      defaultValue: "draft",
      admin: {
        position: "sidebar",
        components: {
          Label: "@/components/admin/LocalizedLabel#default",
        },
      },
    },
    {
      name: "isFeatured",
      label: {
        en: "Featured Listing",
        am: "ልዩ ማስታወቂያ",
      },
      type: "checkbox",
      defaultValue: false,
      index: true,
      admin: {
        position: "sidebar",
        components: {
          Label: "@/components/admin/LocalizedLabel#default",
        },
      },
    },
    {
      name: "views",
      label: {
        en: "Views Count",
        am: "እይታዎች ብዛት",
      },
      type: "number",
      defaultValue: 0,
      index: true,
      admin: {
        readOnly: true,
        position: "sidebar",
        components: {
          Label: "@/components/admin/LocalizedLabel#default",
        },
      },
    },
    {
      name: "chatClicks",
      label: {
        en: "Chat Clicks",
        am: "የውይይት ጠቅታዎች",
      },
      type: "number",
      defaultValue: 0,
      index: true,
      admin: {
        readOnly: true,
        position: "sidebar",
        components: {
          Label: "@/components/admin/LocalizedLabel#default",
        },
      },
    },
    {
      name: "expiryDate",
      label: {
        en: "Expiry Date",
        am: "የሚያበቃበት ቀን",
      },
      type: "date",
      index: true,
      admin: {
        readOnly: true,
        hidden: true,
        position: "sidebar",
        description: {
          en: "The date when this listing expires, this date will automaticaly set based on the pricing plan and payment status",
          am: "ይህ ማስታወቂያ የሚያበቃበት ቀን፣ ይህ ቀን በዋጋ እቅዱ እና በክፍያ ሁኔታው ላይ ተመስርቶ በራስ-ሰር ይዘጋጃል",
        },
        components: {
          Label: "@/components/admin/LocalizedLabel#default",
          Description: "@/components/admin/LocalizedDescription#default",
        },
      },
    },
    {
      name: "paymentStatus",
      label: {
        en: "Payment Status",
        am: "የክፍያ ሁኔታ",
      },
      type: "ui",
      admin: {
        components: {
          Cell: "@/components/admin/PaymentStatusCell#default",
          Label: "@/components/admin/LocalizedLabel#default",
        },
      },
    },
    {
      name: "paymentRedirect",
      label: {
        en: "Payment Redirect",
        am: "ወደ ክፍያ መመለሻ",
      },
      type: "ui",
      admin: {
        disableListColumn: true,
        components: {
          Field: "@/components/admin/PaymentRedirect#default",
          Label: "@/components/admin/LocalizedLabel#default",
        },
      },
    },
    {
      name: "searchText",
      type: "textarea",
      admin: { hidden: true },
    },
    {
      name: "upsellEmailSent",
      type: "checkbox",
      defaultValue: false,
      admin: { hidden: true },
    },
    {
      name: "expiryEmailSent",
      type: "checkbox",
      defaultValue: false,
      admin: { hidden: true },
    },
    {
      name: "searchKeywords",
      type: "array",
      admin: { hidden: true },
      fields: [
        { name: "keyword", type: "text" },
        { name: "weight", type: "number" },
      ],
    },
    {
      name: "attributesFlattened",
      type: "array",
      admin: { hidden: true },
      fields: [{ name: "value", type: "text", index: true }],
    },
  ],
};
