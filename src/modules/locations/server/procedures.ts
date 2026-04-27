import { LOCATIONS_FILTER_LIMIT } from "@/constants";
import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { z } from "zod";

export const locationsRouter = createTRPCRouter({
  getMany: baseProcedure
    .input(
      z.object({
        cursor: z.number().default(1),
        limit: z.number().default(LOCATIONS_FILTER_LIMIT),
        locale: z.string().optional(),
        parentId: z.string().optional(),
        all: z.boolean().optional(),
      }),
    )

    .query(async ({ ctx, input }) => {
      const where: any = {};

      if (input.parentId) {
        where.parent = { equals: input.parentId };
      } else if (!input.all) {
        where.parent = { exists: false };
      }

      const data = await ctx.db.find({
        collection: "locations",
        where,
        page: input.cursor,
        limit: input.limit,
        sort: "name",
        locale: ctx.locale as any,
      });

      // console.log("data", data);
      return data;
    }),
});
