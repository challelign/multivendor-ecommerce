import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { z } from "zod";
import type { Sort, Where } from "payload";
import { Category, Media, Tenant, Location } from "@/payload-types";
import { sortValues } from "../search-params";
import { DEFAULT_LIMIT } from "@/constants";

/**
 * Round-trip through JSON to strip MongoDB ObjectId buffers, Mongoose model
 * methods and any other non-serialisable values before passing to the client.
 */
function toPlain<T>(value: T): T {
  return JSON.parse(JSON.stringify(value ?? null));
}

export const productsRouter = createTRPCRouter({
  getOne: baseProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const product = await ctx.db.findByID({
        collection: "products",
        id: input.id,
        depth: 2,
      });
      return toPlain({
        ...product,
        image: product.image as Media | null,
        tenant: product.tenant as Tenant & { image: Media | null },
      });
    }),

  getMany: baseProcedure
    .input(
      z.object({
        cursor: z.number().default(1),
        limit: z.number().default(DEFAULT_LIMIT),
        category: z.string().nullable().optional(),
        minPrice: z.string().nullable().optional(),
        maxPrice: z.string().nullable().optional(),
        tags: z.array(z.string()).nullable().optional(),
        locations: z.array(z.string()).nullable().optional(),
        sort: z.enum(sortValues).default("curated"),
        tenantSlug: z.string().nullable().optional(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const where: Where = {};

      let sort: Sort = "-createdAt";
      if (input.sort === "curated") sort = "-createdAt";
      else if (input.sort === "hot_and_new") sort = "name";
      else if (input.sort === "trending") sort = "+createdAt";

      if (input.minPrice && input.maxPrice) {
        where.price = {
          greater_than_equal: input.minPrice,
          less_than_equal: input.maxPrice,
        };
      } else if (input.minPrice) {
        where.price = { greater_than_equal: input.minPrice };
      } else if (input.maxPrice) {
        where.price = { less_than_equal: input.maxPrice };
      }

      if (input.tenantSlug) {
        where["tenant.slug"] = { equals: input.tenantSlug };
      }

      if (input.category) {
        const categoriesData = await ctx.db.find({
          collection: "categories",
          limit: 1,
          depth: 1,
          pagination: false,
          where: { slug: { equals: input.category } },
        });

        if (categoriesData.docs.length > 0) {
          const categoryDoc = categoriesData.docs[0]!;

          if (categoryDoc.parent) {
            where["subcategory.slug"] = { equals: input.category };
          } else {
            const subcategoriesData = await ctx.db.find({
              collection: "categories",
              pagination: false,
              where: { parent: { equals: categoryDoc.id } },
            });
            const subcategoriesSlugs = subcategoriesData.docs.map(
              (doc) => doc.slug,
            );
            where["category.slug"] = {
              in: [categoryDoc.slug, ...subcategoriesSlugs],
            };
          }
        }
      }

      if (input.tags?.length) {
        where["tags.name"] = { in: input.tags };
      }

      if (input.locations?.length) {
        where["location.name"] = { in: input.locations };
      }

      const data = await ctx.db.find({
        collection: "products",
        depth: 2,
        where,
        sort,
        page: input.cursor,
        limit: input.limit,
      });

      return toPlain({
        ...data,
        docs: data.docs.map((doc) => ({
          ...doc,
          image: doc.image as Media | null,
          tenant: doc.tenant as Tenant & { image: Media | null },
          subcategory: doc.subcategory as Category | null,
          location: doc.location as Location | null,
          city: doc.city as Location | null,
        })),
      });
    }),
});
