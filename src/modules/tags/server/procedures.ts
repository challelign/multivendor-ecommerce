import { TAGS_FILTER_LIMIT } from "@/constants";
import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { z } from "zod";

export const tagsRouter = createTRPCRouter({
  getMany: baseProcedure
    .input(
      z.object({
        cursor: z.number().default(1),
        limit: z.number().default(TAGS_FILTER_LIMIT),
        locale: z.string().optional(),
        search: z.string().optional(),
      }),
    )

    .query(async ({ ctx, input }) => {
      const where: any = {};
      if (input.search) {
        where.name = {
          contains: input.search,
        };
      }

      const data = await ctx.db.find({
        collection: "tags",
        where,
        page: input.cursor,
        limit: input.limit,
        locale: ctx.locale as any,
      });

      return data;
    }),
});
