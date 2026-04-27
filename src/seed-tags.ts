import { getPayload } from "payload";
import configPromise from "@payload-config";
import { tags } from "./seed/tags";

const seedTags = async () => {
  const payload = await getPayload({
    config: configPromise,
  });

  console.log("[Seed] Clearing existing tags...");
  const existingTags = await payload.find({
    collection: "tags",
    limit: 1000,
  });

  for (const tag of existingTags.docs) {
    await payload.delete({ collection: "tags", id: tag.id });
  }

  console.log("[Seed] Seeding tags...");
  for (const tag of tags) {
    await payload.create({
      collection: "tags",
      data: {
        name: {
          en: tag.name,
          am: tag.name_am || tag.name,
        },
      },
      locale: "all",
      skipValidation: true,
    } as any);
  }

  console.log("[Seed] Tag seeding completed successfully.");
};

try {
  await seedTags();
  process.exit(0);
} catch (error: any) {
  console.error("Tag seed failed");
  if (error.data && error.data.errors) {
    console.error(JSON.stringify(error.data.errors, null, 2));
  } else {
    console.error(error);
  }
  process.exit(1);
}
