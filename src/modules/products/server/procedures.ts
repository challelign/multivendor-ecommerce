import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { z } from "zod";
import type { Sort, Where } from "payload";
import { Category, Media, Tenant, Location } from "@/payload-types";
import { sortValues } from "../search-params"; // to import sort values from search-params.ts nuqs/server
import { DEFAULT_LIMIT } from "@/constants";

export const productsRouter = createTRPCRouter({
  getOne: baseProcedure
    .input(
      z.object({
        id: z.string(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const product = await ctx.db.findByID({
        collection: "products",
        id: input.id,
        depth: 2, // Load the "product.image" and "product.tenant" and "product.tenant.image"
        locale: ctx.locale as any,
      });

      // Find the first user associated with this tenant to act as the "seller"
      let sellerId = "";
      const tenantId = product.tenant
        ? typeof product.tenant === "string"
          ? product.tenant
          : product.tenant.id
        : null;

      if (tenantId) {
        const sellers = await ctx.db.find({
          collection: "users",
          where: {
            "tenants.tenant": {
              equals: tenantId,
            },
          },
          limit: 1,
        });
        sellerId = sellers.docs[0]?.id || "";
      }

      return {
        ...product,
        image: product.image as Media | null,
        tenant: product.tenant as Tenant & { image: Media | null },
        sellerId,
      };
    }),

  getMany: baseProcedure
    .input(
      z.object({
        cursor: z.number().default(1),
        limit: z.number().default(DEFAULT_LIMIT),
        category: z.string().nullable().optional(),
        minPrice: z.string().nullable().optional(),
        maxPrice: z.string().nullable().optional(),
        tags: z.array(z.string()).nullable().optional(), // Optional array of strings
        locations: z.array(z.string()).nullable().optional(), // Optional array of strings
        sort: z.enum(sortValues).default("curated"),
        tenantSlug: z.string().nullable().optional(),
        search: z.string().nullable().optional(),
        locale: z.string().optional(),
      }),
    )

    .query(async ({ ctx, input }) => {
      const where: Where = {};

      // if (input.minPrice) {
      //   where["price"] = {
      //     greater_than_equal: input.minPrice,
      //   };
      // }

      // if (input.maxPrice) {
      //   where["price"] = {
      //     less_than_equal: input.maxPrice,
      //   };
      // }

      /*
      const priceFilter: Record<string, unknown> = {};
      if (input.minPrice) {
        priceFilter.greater_than_equal = input.minPrice;
      }
      if (input.maxPrice) {
        priceFilter.less_than_equal = input.maxPrice;
      }
      if (Object.keys(priceFilter).length > 0) {
        where["price"] = priceFilter;
      }
      */

      // for sort filter
      let sort: Sort = "-createdAt";

      if (input.sort === "curated") {
        sort = "-createdAt";
      } else if (input.sort === "hot_and_new") {
        sort = "name";
      } else if (input.sort === "trending") {
        sort = "+createdAt";
      }
      // for price filter
      if (input.minPrice && input.maxPrice) {
        where.price = {
          greater_than_equal: input.minPrice,
          less_than_equal: input.maxPrice,
        };
      } else if (input.minPrice) {
        where.price = {
          greater_than_equal: input.minPrice,
        };
      } else if (input.maxPrice) {
        where.price = {
          ...where.price,
          less_than_equal: input.maxPrice,
        };
      }

      if (input.tenantSlug) {
        where["tenant.slug"] = {
          equals: input.tenantSlug,
        };
      }

      // for category filter
      if (input.category) {
        const categoriesData = await ctx.db.find({
          collection: "categories",
          limit: 1,
          depth: 1, // Populate "parent" to check if it's a subcategory
          pagination: false,
          locale: ctx.locale as any,
          where: {
            slug: {
              equals: input.category,
            },
          },
        });

        // console.log(
        //   "[categoriesData]",
        //   JSON.stringify(categoriesData, null, 2),
        // );

        if (categoriesData.docs.length > 0) {
          const categoryDoc = categoriesData.docs[0]!;

          // Check if this is a subcategory (has a parent)
          if (categoryDoc.parent) {
            // It's a subcategory, filter by "subcategory.slug"
            where["subcategory.slug"] = {
              equals: input.category,
            };
          } else {
            // It's a top-level category, include all products in this category (and its subcategories)
            // Fetch subcategories to include them in the query
            const subcategoriesData = await ctx.db.find({
              collection: "categories",
              pagination: false,
              locale: ctx.locale as any,
              where: {
                parent: {
                  equals: categoryDoc.id,
                },
              },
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

      // for search
      if (input.search) {
        const keywords = input.search
          .split(/\s+/)
          .filter(Boolean)
          .map((k) => k.trim());
        if (keywords.length > 0) {
          where.and = [
            ...(Array.isArray(where.and) ? where.and : []),
            ...keywords.map(
              (keyword) =>
                ({
                  or: [
                    {
                      name: {
                        like: keyword,
                      },
                    },
                    {
                      "name.en": {
                        like: keyword,
                      },
                    },
                    {
                      "name.am": {
                        like: keyword,
                      },
                    },
                    {
                      description: {
                        like: keyword,
                      },
                    },
                    {
                      "description.en": {
                        like: keyword,
                      },
                    },
                    {
                      "description.am": {
                        like: keyword,
                      },
                    },
                  ],
                }) as any,
            ),
          ];
        }
      }

      // for tags filter
      if (input.tags?.length) {
        // Fetch tag IDs that match the names in any locale
        const tagsData = await ctx.db.find({
          collection: "tags",
          pagination: false,
          where: {
            or: [
              {
                name: {
                  in: input.tags,
                },
              },
              {
                "name.en": {
                  in: input.tags,
                },
              },
              {
                "name.am": {
                  in: input.tags,
                },
              },
            ],
          },
        });

        // console.log("[SEARC_QUERY]", input.search);

        const tagIds = tagsData.docs.map((tag) => tag.id);

        if (tagIds.length > 0) {
          where["tags"] = {
            in: tagIds,
          };
        } else {
          // If no tags found by name, ensure no products are returned
          where["tags"] = {
            in: ["non-existent-id"],
          };
        }
      }

      // for Location filter
      if (input.locations?.length) {
        where["location.slug"] = {
          in: input.locations,
        };
      }

      // // ---start Visibility & Expiry Filtering ---
      // const now = new Date().toISOString();

      // // 1. Expiry check: Must have an expiryDate and it must be in the future
      // where.expiryDate = {
      //   greater_than_equal: now,
      // };

      // // 2. Payment/Free Plan check:
      // // Plan must be Free (price == 0) OR Payment must be Success
      // where.and = [
      //   ...(where.and || []),
      //   {
      //     or: [
      //       {
      //         "pricingPlan.price": {
      //           equals: 0,
      //         },
      //       },
      //       {
      //         "payment.status": {
      //           equals: "success",
      //         },
      //       },
      //     ],
      //   },
      // ];
      // //end ------------------------------------

      const data = await ctx.db.find({
        collection: "products",
        // depth: 1, // Populate "category"& "image","tenants"
        depth: 2, // Populate "category"& "image","tenants" & "tenant.image"
        where,
        sort,
        page: input.cursor,
        limit: input.limit,
        locale: ctx.locale as any,
      });

      // console.log("[data]", JSON.stringify(data.docs, null, 2));
      return {
        ...data,
        docs: data.docs.map((doc) => ({
          ...doc,
          image: doc.image as Media | null,
          tenant: doc.tenant as Tenant & { image: Media | null },
          subcategory: doc.subcategory as Category | null,
          location: doc.location as Location | null,
          city: doc.city as Location | null,
        })),
      };
    }),

  getRecommended: baseProcedure
    .input(
      z.object({
        productId: z.string(),
        categoryId: z.string().optional(),
        limit: z.number().default(4), // if not RECOMMENDED_FILTER_LIMIT not set
      }),
    )
    .query(async ({ ctx, input }) => {
      const where: Where = {
        id: {
          not_equals: input.productId,
        },
      };

      if (input.categoryId) {
        where.category = {
          equals: input.categoryId,
        };
      }

      // // ---start Visibility & Expiry Filtering ---
      // const now = new Date().toISOString();

      // // 1. Expiry check: Must have an expiryDate and it must be in the future
      // where.expiryDate = {
      //   greater_than_equal: now,
      // };

      // // 2. Payment/Free Plan check:
      // // Plan must be Free (price == 0) OR Payment must be Success
      // where.and = [
      //   ...(where.and || []),
      //   {
      //     or: [
      //       {
      //         "pricingPlan.price": {
      //           equals: 0,
      //         },
      //       },
      //       {
      //         "payment.status": {
      //           equals: "success",
      //         },
      //       },
      //     ],
      //   },
      // ];
      // //end ------------------------------------

      const data = await ctx.db.find({
        collection: "products",
        where,
        limit: input.limit,
        depth: 1,
        sort: "-createdAt",
        locale: ctx.locale as any,
      });

      return data.docs.map((doc) => ({
        ...doc,
        image: doc.image as Media[] | null,
        tenant: doc.tenant as Tenant & { image: Media | null },
        subcategory: doc.subcategory as Category | null,
        location: doc.location as Location | null,
        city: doc.city as Location | null,
      }));
    }),
});
