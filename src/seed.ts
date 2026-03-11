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
    name_am: "ሁሉም",
    slug: "all",
  },
  {
    name: "Vehicles & Transport",
    name_am: "ተሸከርካሪዎች እና ትራንስፖርት",
    slug: "vehicles-transport",
    color: "#FF5722",
    subcategories: [
      {
        name: "Cars",
        name_am: "መኪናዎች",
        slug: "cars",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Body Type",
            name_am: "የሰውነት አይነት",
            slug: "body-type",
            options: [
              { label: "Sedan", label_am: "ሰዳን", value: "sedan" },
              { label: "SUV", label_am: "ኤስዩቪ", value: "suv" },
              { label: "Hatchback", label_am: "ሃችባክ", value: "hatchback" },
              { label: "Pickup", label_am: "ፒካፕ", value: "pickup" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Transmission",
            name_am: "ትራንስሚሽን",
            slug: "transmission",
            options: [
              { label: "Manual", label_am: "ማኑዋል", value: "manual" },
              { label: "Automatic", label_am: "አውቶማቲክ", value: "automatic" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Fuel Type",
            name_am: "የነዳጅ አይነት",
            slug: "fuel-type",
            options: [
              { label: "Petrol", label_am: "ቤንዚን", value: "petrol" },
              { label: "Diesel", label_am: "ናፍጣ", value: "diesel" },
              { label: "Hybrid", label_am: "ሃይብሪድ", value: "hybrid" },
              { label: "Electric", label_am: "ኤሌክትሪክ", value: "electric" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Year",
            name_am: "ዓመተ ምህረት",
            slug: "year",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Mileage (km)",
            name_am: "ኪሎሜትር",
            slug: "mileage",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Engine Capacity (L)",
            name_am: "የሞተር መጠን (ሊ)",
            slug: "engine-size",
            dataType: "number",
          },
        ],
      },
      {
        name: "Motorcycles",
        name_am: "ሞተር ሳይክሎች",
        slug: "motorcycles",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Engine Capacity (cc)",
            name_am: "የሞተር መጠን (CC)",
            slug: "engine-capacity",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Year",
            name_am: "ዓመተ ምህረት",
            slug: "year",
            dataType: "number",
          },
        ],
      },
      {
        name: "Trucks & Trailers",
        name_am: "ጭነት መኪናዎች እና ተሳቢዎች",
        slug: "trucks-trailers",
      },
      {
        name: "Three Wheelers (Bajaj)",
        name_am: "ባጃጅ",
        slug: "three-wheelers-bajaj",
      },
      { name: "Buses & Vanes", name_am: "ባሶች እና ቫኖች", slug: "buses-vans" },
      { name: "Vehicle Parts", name_am: "የመኪና መለዋወጫዎች", slug: "vehicle-parts" },
    ],
    attributes: [
      {
        blockType: "selectFilter",
        name: "Condition",
        name_am: "ሁኔታ",
        slug: "condition",
        options: [
          { label: "New", label_am: "አዲስ", value: "new" },
          { label: "Used", label_am: "ያገለገለ", value: "used" },
          { label: "Reconditioned", label_am: "የታደሰ", value: "reconditioned" },
        ],
      },
    ],
  },
  {
    name: "Property",
    name_am: "ንብረት",
    slug: "property",
    color: "#4CAF50",
    subcategories: [
      {
        name: "Houses for Sale",
        name_am: "የሚሸጡ ቤቶች",
        slug: "houses-for-sale",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Area (sqm)",
            name_am: "ስፋት (ካሬ)",
            slug: "area",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Bedrooms",
            name_am: "የመኝታ ክፍሎች",
            slug: "bedrooms",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Bathrooms",
            name_am: "የመታጠቢያ ክፍሎች",
            slug: "bathrooms",
            dataType: "number",
          },
        ],
      },
      {
        name: "Apartments for Rent",
        name_am: "የሚከራዩ አፓርታማዎች",
        slug: "apartments-for-rent",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Furnishing",
            name_am: "ፈርኒሽንግ",
            slug: "furnishing",
            options: [
              { label: "Furnished", label_am: "የተሟላለት", value: "furnished" },
              {
                label: "Unfurnished",
                label_am: "ያልተሟላለት",
                value: "unfurnished",
              },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Area (sqm)",
            name_am: "ስፋት (ካሬ)",
            slug: "area",
            dataType: "number",
          },
        ],
      },
      { name: "Land & Plots", name_am: "መሬት", slug: "land-plots" },
      {
        name: "Commercial Property",
        name_am: "የንግድ ቦታዎች",
        slug: "commercial-property",
      },
    ],
    attributes: [
      {
        blockType: "selectFilter",
        name: "Property Type",
        name_am: "የንብረት አይነት",
        slug: "property-type",
        options: [
          { label: "Residential", label_am: "መኖሪያ", value: "residential" },
          { label: "Commercial", label_am: "ንግድ", value: "commercial" },
          { label: "Industrial", label_am: "ኢንዱስትሪ", value: "industrial" },
        ],
      },
    ],
  },
  {
    name: "Electronics",
    name_am: "ኤሌክትሮኒክስ",
    slug: "electronics",
    color: "#2196F3",
    subcategories: [
      {
        name: "Mobile Phones",
        name_am: "ሞባይል ስልኮች",
        slug: "mobile-phones",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Brand",
            name_am: "ብራንድ",
            slug: "brand",
            options: [
              { label: "Apple", label_am: "አፕል", value: "apple" },
              { label: "Samsung", label_am: "ሳምሰንግ", value: "samsung" },
              { label: "Google", label_am: "ጎግል", value: "google" },
              { label: "Huawei", label_am: "ሁዋዌ", value: "huawei" },
              { label: "Tecno", label_am: "ቴክኖ", value: "tecno" },
            ],
          },
          {
            blockType: "textFilter",
            name: "RAM (GB)",
            name_am: "ራም (GB)",
            slug: "ram",
          },
          {
            blockType: "textFilter",
            name: "Storage (GB)",
            name_am: "ስቶሬጅ (GB)",
            slug: "storage",
          },
        ],
      },
      {
        name: "Laptops & Computers",
        name_am: "ላፕቶፖች እና ኮምፒውተሮች",
        slug: "computers",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Processor",
            name_am: "ፕሮሰሰር",
            slug: "processor",
            options: [
              { label: "Intel i3", label_am: "Intel i3", value: "i3" },
              { label: "Intel i5", label_am: "Intel i5", value: "i5" },
              { label: "Intel i7", label_am: "Intel i7", value: "i7" },
              { label: "Apple M1", label_am: "Apple M1", value: "m1" },
              { label: "Apple M2", label_am: "Apple M2", value: "m2" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "RAM (GB)",
            name_am: "ራም (GB)",
            slug: "ram",
            dataType: "number",
          },
        ],
      },
      { name: "TVs & Video", name_am: "ቲቪ እና ቪዲዮ", slug: "tv-video" },
      {
        name: "Accessories",
        name_am: "አክሰሰሪዎች",
        slug: "electronics-accessories",
      },
    ],
    attributes: [
      {
        blockType: "selectFilter",
        name: "Condition",
        name_am: "ሁኔታ",
        slug: "condition",
        options: [
          { label: "New", label_am: "አዲስ", value: "new" },
          { label: "Used", label_am: "ያገለገለ", value: "used" },
          { label: "Refurbished", label_am: "የታደሰ", value: "refurbished" },
        ],
      },
    ],
  },
  {
    name: "Home & Furniture",
    name_am: "የቤት ዕቃዎች እና ፈርኒቸር",
    slug: "home-furniture",
    color: "#FFC107",
    subcategories: [
      {
        name: "Living Room Furniture",
        name_am: "የሳሎን እቃዎች",
        slug: "living-room",
      },
      {
        name: "Bedroom Furniture",
        name_am: "የመኝታ ቤት እቃዎች",
        slug: "bedroom",
      },
      {
        name: "Kitchen Appliances",
        name_am: "የወጥ ቤት እቃዎች",
        slug: "kitchen-appliances",
      },
      {
        name: "Office Furniture",
        name_am: "የቢሮ እቃዎች",
        slug: "office-furniture",
      },
    ],
  },
  {
    name: "Fashion & Beauty",
    name_am: "ፋሽን እና ውበት",
    slug: "fashion-beauty",
    color: "#E91E63",
    subcategories: [
      {
        name: "Clothing",
        name_am: "ልብሶች",
        slug: "clothing",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Size",
            name_am: "መጠን",
            slug: "size",
            options: [
              { label: "S", label_am: "ኤስ", value: "s" },
              { label: "M", label_am: "ኤም", value: "m" },
              { label: "L", label_am: "ኤል", value: "l" },
              { label: "XL", label_am: "ኤክስ ኤል", value: "xl" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Gender",
            name_am: "ጾታ",
            slug: "gender",
            options: [
              { label: "Men", label_am: "ወንድ", value: "men" },
              { label: "Women", label_am: "ሴት", value: "women" },
              { label: "Unisex", label_am: "ሁለቱም", value: "unisex" },
            ],
          },
        ],
      },
      { name: "Shoes", name_am: "ጫማዎች", slug: "shoes" },
      {
        name: "Jewelry & Watches",
        name_am: "ጌጣጌጥ እና ሰዓቶች",
        slug: "jewelry-watches",
      },
      { name: "Cosmetics", name_am: "ኮስሜቲክስ", slug: "cosmetics" },
    ],
  },
  {
    name: "Agriculture & Food",
    name_am: "ግብርና እና ምግብ",
    slug: "agriculture-food",
    color: "#795548",
    subcategories: [
      { name: "Livestock", name_am: "ከብቶች", slug: "livestock" },
      { name: "Crops & Seeds", name_am: "ሰብሎች እና ዘሮች", slug: "crops-seeds" },
      { name: "Farm Tools", name_am: "የግብርና መሳሪያዎች", slug: "farm-tools" },
      { name: "Food Items", name_am: "የምግብ ዕቃዎች", slug: "food-items" },
    ],
  },
  {
    name: "Industrial & Construction",
    name_am: "ኢንዱስትሪ እና ግንባታ",
    slug: "industrial-construction",
    color: "#607D8B",
    subcategories: [
      {
        name: "Heavy Machinery",
        name_am: "ከባድ ማሽነሪዎች",
        slug: "heavy-machinery",
      },
      {
        name: "Construction Materials",
        name_am: "የግንባታ እቃዎች",
        slug: "construction-materials",
      },
      {
        name: "Industrial Tools",
        name_am: "የኢንዱስትሪ መሳሪያዎች",
        slug: "industrial-tools",
      },
    ],
  },
  {
    name: "Jobs & Services",
    name_am: "ስራዎች እና አገልግሎቶች",
    slug: "jobs-services",
    color: "#00BCD4",
    subcategories: [
      { name: "Job Listings", name_am: "የስራ ማስታወቂያዎች", slug: "jobs" },
      { name: "Cleaning Services", name_am: "የጽዳት አገልግሎቶች", slug: "cleaning" },
      { name: "Repair Services", name_am: "የጥገና አገልግሎቶች", slug: "repair" },
      {
        name: "Educational Services",
        name_am: "የትምህርት አገልግሎቶች",
        slug: "education",
      },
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
            filterable: true,
            searchable: true,
            isVariant: false, // Defaulting to false for seeded items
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
          },
          locale: "all",
          skipValidation: true,
        } as any);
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
