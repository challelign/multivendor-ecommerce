import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { z } from "zod";
import type { Sort, Where } from "payload";
import { Category, Media, Tenant, Location } from "@/payload-types";
import { sortValues } from "../search-params"; // to import sort values from search-params.ts nuqs/server
import { DEFAULT_LIMIT } from "@/constants";
import { ProductService } from "@/services/product.service";
import { SearchService } from "@/services/search.service";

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

      const now = new Date();
      const isExpired =
        product.expiryDate && new Date(product.expiryDate) < now;

      // Extract plan details safely
      const plan = product?.pricingPlan;
      const planPrice = typeof plan === "object" ? (plan as any)?.price : null;
      const isFree = planPrice === 0 || planPrice < 0;

      const isPaid = (product?.payment as any)?.status === "success";

      if (!product || isExpired || (!isFree && !isPaid)) {
        throw new Error("This product is no longer available or has expired.");
      }

      // This seller Helps to get TrustBadge level
      let seller: any = null;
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
          overrideAccess: true,
          depth: 0,
        });
        seller = sellers.docs[0] || null;
      }

      console.log("[SELLER]", seller);
      return {
        ...product,
        image: product.image as Media | null,
        tenant: product.tenant as Tenant & { image: Media | null },
        seller,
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
        cities: z.array(z.string()).nullable().optional(),
        attributes: z.array(z.string()).nullable().optional(),
        locale: z.string().optional(),
        isVisible: z.boolean().default(true), // if false then show all products even expired ones
      }),
    )

    .query(async ({ ctx, input }) => {
      // Use ProductService to build the complex where clause
      const where = await ProductService.buildSearchQuery(
        {
          search: input.search || undefined,
          category: input.category || undefined,
          minPrice: input.minPrice ? Number(input.minPrice) : undefined,
          maxPrice: input.maxPrice ? Number(input.maxPrice) : undefined,
          tags: input.tags || undefined,
          locations: input.locations || undefined,
          cities: input.cities || undefined,
          attributes: input.attributes || undefined,
          isVisible: input.isVisible,
        },
        ctx.db,
        ctx.locale as string,
      );

      if (input.tenantSlug) {
        where["tenant.slug"] = {
          equals: input.tenantSlug,
        };
      }

      console.log("[WHERE]", where);

      // Define sorting strategies
      const sortMap: Record<string, string | string[]> = {
        curated: ["-pricingPlan.boostLevel", "-isFeatured", "-createdAt"],
        hot_and_new: ["-pricingPlan.boostLevel", "name", "-createdAt"],
        trending: ["-pricingPlan.boostLevel", "-views", "-createdAt"],
        price_low_to_high: ["-pricingPlan.boostLevel", "price", "-createdAt"],
        price_high_to_low: ["-pricingPlan.boostLevel", "-price", "-createdAt"],
      };

      const sort = sortMap[input.sort as string] || "-createdAt";

      const data = await ctx.db.find({
        collection: "products",
        depth: 2,
        where,
        sort,
        page: input.cursor,
        limit: input.limit,
        locale: ctx.locale as any,
      });

      // Relevance Scoring (Post-query)
      let docs = data.docs;
      if (input.search) {
        docs = ProductService.scoreProducts(docs as any, input.search);
        // Log search analytics
        await SearchService.logSearch(
          input.search,
          data.totalDocs,
          ctx.db,
          ctx.userId || undefined,
          (ctx.user as any)?.tenants?.[0]?.tenant || undefined,
        );
      }

      // Pre-fetch sellers for all tenants in the batch for performance and accurate trustLevels
      const tenantIds = data.docs
        .map((doc: any) =>
          typeof doc.tenant === "object" ? doc.tenant?.id : doc.tenant,
        )
        .filter(Boolean);

      const sellersResult = await ctx.db.find({
        collection: "users",
        where: {
          "tenants.tenant": {
            in: tenantIds,
          },
        },
        overrideAccess: true,
        depth: 0,
      });

      const sellersMap = new Map();
      sellersResult.docs.forEach((user: any) => {
        user.tenants?.forEach((t: any) => {
          const tId = typeof t.tenant === "object" ? t.tenant?.id : t.tenant;
          if (tId) sellersMap.set(tId, user);
        });
      });

      console.log("[DATA]", data);
      return {
        ...data,
        docs: data.docs.map((doc: any) => {
          const tId =
            typeof doc.tenant === "object" ? doc.tenant?.id : doc.tenant;
          const matchedSeller = sellersMap.get(tId);

          return {
            ...doc,
            image: doc.image as Media | null,
            tenant: doc.tenant as Tenant & { image: Media | null },
            subcategory: doc.subcategory as Category | null,
            location: doc.location as Location | null,
            city: doc.city as Location | null,
            trustLevel: matchedSeller?.verificationLevel || "bronze",
          };
        }),
      };
    }),

  getRecommended: baseProcedure
    .input(
      z.object({
        productId: z.string(),
        categoryId: z.string().optional(),
        limit: z.number().default(4),
      }),
    )
    .query(async ({ ctx, input }) => {
      const recommendations = await ProductService.getRecommendations(
        input.productId,
        ctx.db,
        ctx.locale as string,
        input.limit,
        input.categoryId,
      );

      // Resolver seller trust levels for recommendations
      const tenantIds = recommendations
        .map((doc: any) =>
          typeof doc.tenant === "object" ? doc.tenant?.id : doc.tenant,
        )
        .filter(Boolean);

      const sellersResult = await ctx.db.find({
        collection: "users",
        where: {
          "tenants.tenant": {
            in: tenantIds,
          },
        },
        overrideAccess: true,
        depth: 0,
      });

      const sellersMap = new Map();
      sellersResult.docs.forEach((user: any) => {
        user.tenants?.forEach((t: any) => {
          const tId = typeof t.tenant === "object" ? t.tenant?.id : t.tenant;
          if (tId) sellersMap.set(tId, user);
        });
      });

      return recommendations.map((doc: any) => {
        const tId =
          typeof doc.tenant === "object" ? doc.tenant?.id : doc.tenant;
        const matchedSeller = sellersMap.get(tId);

        return {
          ...doc,
          image: doc.image as Media | null,
          tenant: doc.tenant as Tenant & { image: Media | null },
          subcategory: doc.subcategory as Category | null,
          location: doc.location as Location | null,
          city: doc.city as Location | null,
          trustLevel: matchedSeller?.verificationLevel || "bronze",
        };
      });
    }),

  getFilterCounts: baseProcedure
    .input(
      z.object({
        category: z.string().optional(),
        locations: z.array(z.string()).optional(),
        cities: z.array(z.string()).optional(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const where: Where = {};
      ProductService.applyVisibilityFilters(where); // All products in counts must be visible

      if (input.category) {
        where["category.slug"] = { equals: input.category };
      }

      // We remove the location/city restrictions here so that counts remain
      // visible for all options even when one is selected, as requested.
      const products = await ctx.db.find({
        collection: "products",
        where,
        limit: 1000,
        depth: 1,
        locale: ctx.locale as any,
      });

      const tagCounts: Record<string, number> = {};
      const locationCounts: Record<string, number> = {};
      const cityCounts: Record<string, number> = {};
      const attributeCounts: Record<string, number> = {};

      products.docs.forEach((p: any) => {
        // Tag Counts
        (p.tags || []).forEach((t: any) => {
          const name = typeof t === "object" ? t.name : t;
          tagCounts[name] = (tagCounts[name] || 0) + 1;
        });

        // Location Counts (Regions)
        if (p.location) {
          const name =
            typeof p.location === "object" ? p.location.name : p.location;
          locationCounts[name] = (locationCounts[name] || 0) + 1;
        }

        // City Counts
        if (p.city) {
          const name = typeof p.city === "object" ? p.city.name : p.city;
          cityCounts[name] = (cityCounts[name] || 0) + 1;
        }

        // Attribute Value Counts (Dynamic Specs)
        if (p.attributesFlattened && Array.isArray(p.attributesFlattened)) {
          p.attributesFlattened.forEach((attr: any) => {
            attributeCounts[attr.value] =
              (attributeCounts[attr.value] || 0) + 1;
          });
        }
      });

      return {
        tags: Object.entries(tagCounts).map(([name, count]) => ({
          name,
          count,
        })),
        locations: Object.entries(locationCounts).map(([name, count]) => ({
          name,
          count,
        })),
        cities: Object.entries(cityCounts).map(([name, count]) => ({
          name,
          count,
        })),
        attributes: Object.entries(attributeCounts).map(([value, count]) => {
          const [name, val] = value.split(":");
          return { name, value: val, count };
        }),
      };
    }),
});
