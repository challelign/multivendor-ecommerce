import { getPayload } from "payload";
import configPromise from "@payload-config";
import fs from "fs";
import path from "path";

const seedLocations = async () => {
  const payload = await getPayload({
    config: configPromise,
  });
  // Clear existing categories before seeding
  await payload.delete({
    collection: "locations",
    where: {},
  });
  const locationsDataPath = path.resolve(__dirname, "./city.json");
  const locationsData = JSON.parse(fs.readFileSync(locationsDataPath, "utf-8"));

  for (const region of locationsData) {
    const regionSlug = region.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    let parentLocation: any;

    const existingParent = await payload.find({
      collection: "locations",
      where: { slug: { equals: regionSlug } },
    });

    if (existingParent.docs.length > 0 && existingParent.docs[0]) {
      parentLocation = existingParent.docs[0];
    } else {
      parentLocation = await payload.create({
        collection: "locations",
        data: {
          name: {
            en: region.name,
            am: region.name_am || region.name,
          },
          slug: regionSlug,
          parent: null,
        },
        locale: "all",
      } as any);
      console.log(`Created region: ${region.name}`);
    }

    for (const cityObj of region.cities as {
      name: string;
      name_am?: string;
      slug: string;
    }[]) {
      let citySlug =
        cityObj.slug || cityObj.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

      let existingCity = await payload.find({
        collection: "locations",
        where: { slug: { equals: citySlug } },
      });

      // Handle duplicate city slugs across different regions (e.g. "Dilla" in Oromia & Sidama)
      if (existingCity.docs.length > 0 && existingCity.docs[0]) {
        const docParent = existingCity.docs[0].parent;
        const parentId =
          typeof docParent === "object" && docParent !== null
            ? (docParent as any).id || (docParent as any).value
            : docParent;

        if (parentId !== parentLocation.id) {
          citySlug = `${citySlug}-${regionSlug}`;
          existingCity = await payload.find({
            collection: "locations",
            where: { slug: { equals: citySlug } },
          });
        }
      }

      if (existingCity.docs.length === 0) {
        await payload.create({
          collection: "locations",
          data: {
            name: {
              en: cityObj.name,
              am: cityObj.name_am || cityObj.name,
            },
            slug: citySlug,
            parent: parentLocation.id,
          },
          locale: "all",
        } as any);
        console.log(`Created city: ${cityObj.name} in ${region.name}`);
      }
    }
  }
};

try {
  await seedLocations();
  console.log("Locations seed completed successfully");
  process.exit(0);
} catch (error: any) {
  console.error("Locations seed failed");
  if (error.data && error.data.errors) {
    console.error(JSON.stringify(error.data.errors, null, 2));
  } else {
    console.error(error);
  }
  process.exit(1);
}
