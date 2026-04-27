import type { PayloadRequest } from "payload";

type Args = {
  image: any[];
  name: any;
  req: PayloadRequest;
};

export const updateMediaAltTexts = async ({ image, name, req }: Args) => {
  const { payload } = req;

  if (!Array.isArray(image) || !name) return;

  // ✅ Resolve base alt text
  const altBase =
    typeof name === "object"
      ? name.en || name.am || Object.values(name)[0] || "Product Image"
      : name;

  try {
    await Promise.all(
      image.map(async (img: any, index: number) => {
        const id = typeof img === "string" ? img : img?.id;
        if (!id) return;

        const newAlt = image.length > 1 ? `${altBase} - ${index + 1}` : altBase;

        try {
          // ✅ Fetch current media (avoid unnecessary updates)
          const media = await payload.findByID({
            collection: "media",
            id,
            depth: 0,
          });

          if (!media) return;

          // ✅ Skip if already correct
          if (media.alt === newAlt) return;

          // ✅ Update safely
          await payload.update({
            collection: "media",
            id,
            data: {
              alt: newAlt,
            },
            overrideAccess: true,
            context: {
              disableHooks: true, // 🔥 prevent recursion
            },
          });

          payload.logger.info(`[Media Service] Alt updated → ${id}`);
        } catch (err: any) {
          payload.logger.error(
            `[Media Service] Failed for ${id}: ${err.message}`,
          );
        }
      }),
    );
  } catch (err: any) {
    payload.logger.error(`[Media Service] Bulk update failed: ${err.message}`);
  }
};
