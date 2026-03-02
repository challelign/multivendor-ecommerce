import { getPayload } from "payload";
import configPromise from "@payload-config";

const globalFilters = [
  {
    blockType: "rangeFilter",
    name: "Price",
    slug: "price",
    currency: "ETB",
    dataType: "currency",
  },
  {
    blockType: "locationFilter",
    name: "Location",
    slug: "location",
    levels: [{ name: "Region" }, { name: "City" }],
  },
  {
    blockType: "selectFilter",
    name: "Posted Date",
    slug: "posted-date",
    options: [
      { label: "Today", value: "today" },
      { label: "Last 3 Days", value: "last-3-days" },
      { label: "Last 7 Days", value: "last-7-days" },
      { label: "Last 30 Days", value: "last-30-days" },
    ],
  },
  {
    blockType: "selectFilter",
    name: "Seller Type",
    slug: "seller-type",
    options: [
      { label: "Owner", value: "owner" },
      { label: "Dealer", value: "dealer" },
      { label: "Company", value: "company" },
    ],
  },
  {
    blockType: "booleanFilter",
    name: "Negotiable",
    slug: "negotiable",
  },
  {
    blockType: "booleanFilter",
    name: "Delivery Available",
    slug: "delivery-available",
  },
  {
    blockType: "booleanFilter",
    name: "Verified Seller",
    slug: "verified-seller",
  },
];

const categories = [
  {
    name: "All",
    slug: "all",
  },
  {
    name: "Vehicles & Transport",
    slug: "vehicles-transport",
    color: "#FF5722",
    subcategories: [
      {
        name: "Cars",
        slug: "cars",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Body Type",
            slug: "body-type",
            options: [
              { label: "Sedan", value: "sedan" },
              { label: "SUV", value: "suv" },
              { label: "Hatchback", value: "hatchback" },
              { label: "Pickup", value: "pickup" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Transmission",
            slug: "transmission",
            options: [
              { label: "Manual", value: "manual" },
              { label: "Automatic", value: "automatic" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Fuel Type",
            slug: "fuel-type",
            options: [
              { label: "Petrol", value: "petrol" },
              { label: "Diesel", value: "diesel" },
              { label: "Hybrid", value: "hybrid" },
              { label: "Electric", value: "electric" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Year",
            slug: "year",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Mileage (km)",
            slug: "mileage",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Engine Capacity (L)",
            slug: "engine-size",
            dataType: "number",
          },
        ],
      },
      {
        name: "Motorcycles",
        slug: "motorcycles",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Engine Capacity (cc)",
            slug: "engine-capacity",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Year",
            slug: "year",
            dataType: "number",
          },
        ],
      },
      { name: "Trucks & Trailers", slug: "trucks-trailers" },
      { name: "Three Wheelers (Bajaj)", slug: "three-wheelers-bajaj" },
      { name: "Buses & Vanes", slug: "buses-vans" },
      { name: "Vehicle Parts", slug: "vehicle-parts" },
    ],
    attributes: [
      {
        blockType: "selectFilter",
        name: "Condition",
        slug: "condition",
        options: [
          { label: "New", value: "new" },
          { label: "Used", value: "used" },
          { label: "Reconditioned", value: "reconditioned" },
        ],
      },
    ],
  },
  {
    name: "Property",
    slug: "property",
    color: "#4CAF50",
    subcategories: [
      {
        name: "Houses for Sale",
        slug: "houses-for-sale",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Area (sqm)",
            slug: "area",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Bedrooms",
            slug: "bedrooms",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Bathrooms",
            slug: "bathrooms",
            dataType: "number",
          },
        ],
      },
      {
        name: "Apartments for Rent",
        slug: "apartments-for-rent",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Furnishing",
            slug: "furnishing",
            options: [
              { label: "Furnished", value: "furnished" },
              { label: "Unfurnished", value: "unfurnished" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Area (sqm)",
            slug: "area",
            dataType: "number",
          },
        ],
      },
      { name: "Land & Plots", slug: "land-plots" },
      { name: "Commercial Property", slug: "commercial-property" },
    ],
    attributes: [
      {
        blockType: "selectFilter",
        name: "Property Type",
        slug: "property-type",
        options: [
          { label: "Residential", value: "residential" },
          { label: "Commercial", value: "commercial" },
          { label: "Industrial", value: "industrial" },
        ],
      },
    ],
  },
  {
    name: "Electronics",
    slug: "electronics",
    color: "#2196F3",
    subcategories: [
      {
        name: "Mobile Phones",
        slug: "mobile-phones",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Brand",
            slug: "brand",
            options: [
              { label: "Apple", value: "apple" },
              { label: "Samsung", value: "samsung" },
              { label: "Google", value: "google" },
              { label: "Huawei", value: "huawei" },
              { label: "Tecno", value: "tecno" },
            ],
          },
          {
            blockType: "textFilter",
            name: "RAM (GB)",
            slug: "ram",
          },
          {
            blockType: "textFilter",
            name: "Storage (GB)",
            slug: "storage",
          },
        ],
      },
      {
        name: "Laptops & Computers",
        slug: "computers",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Processor",
            slug: "processor",
            options: [
              { label: "Intel i3", value: "i3" },
              { label: "Intel i5", value: "i5" },
              { label: "Intel i7", value: "i7" },
              { label: "Apple M1", value: "m1" },
              { label: "Apple M2", value: "m2" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "RAM (GB)",
            slug: "ram",
            dataType: "number",
          },
        ],
      },
      { name: "TVs & Video", slug: "tv-video" },
      { name: "Accessories", slug: "electronics-accessories" },
    ],
    attributes: [
      {
        blockType: "selectFilter",
        name: "Condition",
        slug: "condition",
        options: [
          { label: "New", value: "new" },
          { label: "Used", value: "used" },
          { label: "Refurbished", value: "refurbished" },
        ],
      },
    ],
  },
  {
    name: "Home & Furniture",
    slug: "home-furniture",
    color: "#FFC107",
    subcategories: [
      { name: "Living Room Furniture", slug: "living-room" },
      { name: "Bedroom Furniture", slug: "bedroom" },
      { name: "Kitchen Appliances", slug: "kitchen-appliances" },
      { name: "Office Furniture", slug: "office-furniture" },
    ],
  },
  {
    name: "Fashion & Beauty",
    slug: "fashion-beauty",
    color: "#E91E63",
    subcategories: [
      {
        name: "Clothing",
        slug: "clothing",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Size",
            slug: "size",
            options: [
              { label: "S", value: "s" },
              { label: "M", value: "m" },
              { label: "L", value: "l" },
              { label: "XL", value: "xl" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Gender",
            slug: "gender",
            options: [
              { label: "Men", value: "men" },
              { label: "Women", value: "women" },
              { label: "Unisex", value: "unisex" },
            ],
          },
        ],
      },
      { name: "Shoes", slug: "shoes" },
      { name: "Jewelry & Watches", slug: "jewelry-watches" },
      { name: "Cosmetics", slug: "cosmetics" },
    ],
  },
  {
    name: "Agriculture & Food",
    slug: "agriculture-food",
    color: "#795548",
    subcategories: [
      { name: "Livestock", slug: "livestock" },
      { name: "Crops & Seeds", slug: "crops-seeds" },
      { name: "Farm Tools", slug: "farm-tools" },
      { name: "Food Items", slug: "food-items" },
    ],
  },
  {
    name: "Industrial & Construction",
    slug: "industrial-construction",
    color: "#607D8B",
    subcategories: [
      { name: "Heavy Machinery", slug: "heavy-machinery" },
      { name: "Construction Materials", slug: "construction-materials" },
      { name: "Industrial Tools", slug: "industrial-tools" },
    ],
  },
  {
    name: "Jobs & Services",
    slug: "jobs-services",
    color: "#00BCD4",
    subcategories: [
      { name: "Job Listings", slug: "jobs" },
      { name: "Cleaning Services", slug: "cleaning" },
      { name: "Repair Services", slug: "repair" },
      { name: "Educational Services", slug: "education" },
    ],
  },
];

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
        name: "admin",
        slug: "admin",
        stripeAccountId: "admin",
      },
    });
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
        tenants: [{ tenant: tenantId }],
      },
    });
  }

  // Seed Global Filters removed as it is no longer in config

  // Clear existing categories before seeding
  await payload.delete({
    collection: "categories",
    where: {},
  });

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
            name: attr.name,
            slug: attr.slug || attr.name.toLowerCase().replace(/\s+/g, "-"),
            fieldType: fieldType,
            options:
              attr.options?.map((opt: any) => ({
                label: opt.label,
                value: opt.value,
              })) || undefined,
            required: false,
            filterable: true,
            searchable: true,
            isVariant: false, // Defaulting to false for seeded items
          },
        });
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
        },
      });
    } else {
      parentCategory = await payload.create({
        collection: "categories",
        data: {
          name: category.name,
          slug: category.slug,
          color: (category as any).color,
          parent: null,
          attributes: parentAttributeIds,
        },
      });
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
            name: subcategory.name,
            slug: subcategory.slug,
            parent: parentCategory.id,
            attributes: subAttributeIds,
          },
        });
        if (existingSub.docs[0]) {
          await payload.update({
            collection: "categories",
            id: existingSub.docs[0].id,
            data: {
              attributes: subAttributeIds,
            },
          });
        }
      }
    }
  }
};

try {
  await seed();
  console.log("Seed completed successfully");
  process.exit(0);
} catch (error) {
  console.error("Seed failed", error);
  process.exit(1);
}
