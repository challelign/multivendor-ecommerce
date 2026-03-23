import { getPayload } from "payload";
import configPromise from "@payload-config";
import { categories } from "./seed/categories";

const seed = async () => {
  const payload = await getPayload({
    config: configPromise,
  });

  // Creating tenant
  const adminTenat = await payload.find({
    collection: "tenants",
    where: {
      slug: {
        equals: "admin",
      },
    },
  });

  let tenantId: string = "";
  if (adminTenat.docs.length > 0 && adminTenat.docs[0]) {
    tenantId = adminTenat.docs[0].id;
  } else {
    const newTenant = await payload.create({
      collection: "tenants",
      data: {
        name: {
          en: "admin",
          am: "አስተዳዳሪ",
        },
        slug: "admin",
        stripeAccountId: "admin",
      },
      locale: "all",
    } as any);
    tenantId = newTenant.id;
  }

  // Create admin user
  const adminUser = await payload.find({
    collection: "users",
    where: {
      email: {
        equals: "admin@demo.com",
      },
    },
  });

  if (adminUser.docs.length === 0) {
    await payload.create({
      collection: "users",
      data: {
        email: "admin@demo.com",
        password: "demo",
        roles: ["super-admin"],
        username: "admin",
        _verified: true,
        tenants: [{ tenant: tenantId }],
      },
    });
  }

  // Non-destructive category seeded.
  // We no longer clear existing categories.

  // Helper function to create attributes and return their IDs
  const createAttributes = async (attributesArr: any[]) => {
    const attributeIds: string[] = [];
    for (const attr of attributesArr) {
      if (!attr) continue;

      const existingAttr = await payload.find({
        collection: "attributes",
        where: {
          slug: {
            equals: attr.slug || attr.name.toLowerCase().replace(/\s+/g, "-"),
          },
        },
      });

      if (existingAttr.docs.length > 0 && existingAttr.docs[0]) {
        attributeIds.push(existingAttr.docs[0].id);
      } else {
        // Map old schema to new Attributes schema
        let fieldType: "text" | "number" | "select" | "checkbox" | "textarea" =
          "text";
        if (attr.blockType === "selectFilter") fieldType = "select";
        if (attr.blockType === "rangeFilter" && attr.dataType === "number")
          fieldType = "number";
        if (attr.blockType === "booleanFilter") fieldType = "checkbox";
        if (attr.blockType === "textFilter") fieldType = "text";

        const newAttr = await payload.create({
          collection: "attributes",
          data: {
            name: {
              en: attr.name,
              am: (attr as any).name_am || attr.name,
            },
            slug: attr.slug || attr.name.toLowerCase().replace(/\s+/g, "-"),
            fieldType: fieldType,
            options:
              attr.options?.map((opt: any) => ({
                label: {
                  en: opt.label,
                  am: opt.label_am || opt.label,
                },
                value: opt.value,
              })) || undefined,
            required: false,
            filterable: attr.filterable !== undefined ? attr.filterable : true,
            searchable: attr.searchable !== undefined ? attr.searchable : true,
            isVariant: attr.isVariant || false,
          },
          locale: "all",
          skipValidation: true,
        } as any);
        attributeIds.push(newAttr.id);
      }
    }
    return attributeIds;
  };

  for (const category of categories) {
    let parentCategory: any;
    const existingParent = await payload.find({
      collection: "categories",
      where: { slug: { equals: category.slug } },
    });

    const parentAttributeIds = await createAttributes(
      (category as any).attributes || [],
    );

    if (existingParent.docs.length > 0) {
      parentCategory = existingParent.docs[0];
      // Update parent category with attributes just in case
      await payload.update({
        collection: "categories",
        id: parentCategory.id,
        data: {
          attributes: parentAttributeIds,
          variantAttributes: parentAttributeIds.filter(
            (_, i) => (category as any).attributes?.[i]?.isVariant,
          ),
        },
      });
    } else {
      parentCategory = await payload.create({
        collection: "categories",
        data: {
          name: {
            en: category.name,
            am: (category as any).name_am || category.name,
          },
          slug: category.slug,
          color: (category as any).color,
          parent: null,
          attributes: parentAttributeIds,
          variantAttributes: parentAttributeIds.filter(
            (_, i) => (category as any).attributes?.[i]?.isVariant,
          ),
        },
        locale: "all",
        skipValidation: true,
      } as any);
    }

    for (const subcategory of (category as any).subcategories || []) {
      const existingSub = await payload.find({
        collection: "categories",
        where: { slug: { equals: subcategory.slug } },
      });

      const subAttributeIds = await createAttributes(
        subcategory.attributes || [],
      );

      if (existingSub.docs.length === 0) {
        await payload.create({
          collection: "categories",
          data: {
            name: {
              en: subcategory.name,
              am: subcategory.name_am || subcategory.name,
            },
            slug: subcategory.slug,
            parent: parentCategory.id,
            attributes: subAttributeIds,
            variantAttributes: subAttributeIds.filter(
              (_, i) => subcategory.attributes?.[i]?.isVariant,
            ),
          },
          locale: "all",
          skipValidation: true,
        } as any);
      } else {
        // Correctly update existing subcategory with new attributes
        if (existingSub.docs[0]) {
          await payload.update({
            collection: "categories",
            id: existingSub.docs[0].id,
            data: {
              attributes: subAttributeIds,
              variantAttributes: subAttributeIds.filter(
                (_, i) => subcategory.attributes?.[i]?.isVariant,
              ),
            },
          });
        }
      }
    }
  }
};

try {
  await seed();
  process.exit(0);
} catch (error: any) {
  console.error("Seed failed");
  if (error.data && error.data.errors) {
    console.error(JSON.stringify(error.data.errors, null, 2));
  } else {
    console.error(error);
  }
  process.exit(1);
}
