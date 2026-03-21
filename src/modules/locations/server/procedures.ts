import { DEFAULT_LIMIT, FILTER_LIMIT } from "@/constants";
import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { z } from "zod";

export const locationsRouter = createTRPCRouter({
  getMany: baseProcedure
    .input(
      z.object({
        cursor: z.number().default(1),
        limit: z.number().default(FILTER_LIMIT),
        locale: z.string().optional(),
      }),
    )

    .query(async ({ ctx, input }) => {
      const data = await ctx.db.find({
        collection: "locations",
        where: {
          parent: {
            exists: false,
          },
        },
        page: input.cursor,
        limit: input.limit,
        sort: "name",
        locale: ctx.locale as any,
      });

      // console.log("data", data);
      return data;
    }),
});
