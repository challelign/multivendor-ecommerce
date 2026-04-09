import { baseProcedure, createTRPCRouter } from "@/trpc/init";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { headers as getHeaders } from "next/headers";

export const chatRouter = createTRPCRouter({
  getOrCreateConversation: baseProcedure
    .input(
      z.object({
        sellerId: z.string(),
        productId: z.string(),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      const headers = await getHeaders();
      const { user } = await ctx.db.auth({ headers });

      if (!user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "You must be logged in to start a conversation",
        });
      }

      if (user.id === input.sellerId) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "You cannot start a conversation with yourself",
        });
      }

      // Check for existing conversation
      const existing = await ctx.db.find({
        collection: "conversations",
        where: {
          and: [
            { buyer: { equals: user.id } },
            { seller: { equals: input.sellerId } },
            { product: { equals: input.productId } },
          ],
        },
        limit: 1,
      });

      if (existing.docs.length > 0) {
        return existing.docs[0];
      }

      // Create new conversation
      const product = await ctx.db.findByID({
        collection: "products",
        id: input.productId,
      });

      if (!product) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Product not found",
        });
      }

      // @ts-ignore - tenant added by plugin
      const tenantId =
        typeof product.tenant === "string"
          ? product.tenant
          : product.tenant?.id;

      const conversation = await ctx.db.create({
        collection: "conversations",
        data: {
          buyer: user.id,
          seller: input.sellerId,
          product: input.productId,
          tenant: tenantId,
        },
      });

      return conversation;
    }),

  getMessages: baseProcedure
    .input(z.object({ conversationId: z.string() }))
    .query(async ({ input, ctx }) => {
      const headers = await getHeaders();
      const { user } = await ctx.db.auth({ headers });

      if (!user) {
        throw new TRPCError({ code: "UNAUTHORIZED" });
      }

      const messages = await ctx.db.find({
        collection: "messages",
        where: {
          conversation: { equals: input.conversationId },
        },
        sort: "createdAt",
        limit: 100,
      });

      return messages.docs;
    }),

  sendMessage: baseProcedure
    .input(
      z.object({
        conversationId: z.string(),
        content: z.string().min(1),
        receiverId: z.string(),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      const headers = await getHeaders();
      const { user } = await ctx.db.auth({ headers });

      if (!user) {
        throw new TRPCError({ code: "UNAUTHORIZED" });
      }

      const conversation = await ctx.db.findByID({
        collection: "conversations",
        id: input.conversationId,
      });

      if (!conversation) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Conversation not found",
        });
      }

      // @ts-ignore - tenant added by plugin
      const tenantId =
        typeof conversation.tenant === "string"
          ? conversation.tenant
          : conversation.tenant?.id;

      // Resolve receiver if not provided
      let receiverId = input.receiverId;
      if (!receiverId) {
        receiverId =
          (typeof conversation.buyer === "string"
            ? conversation.buyer
            : conversation.buyer.id) === user.id
            ? typeof conversation.seller === "string"
              ? conversation.seller
              : conversation.seller.id
            : typeof conversation.buyer === "string"
              ? conversation.buyer
              : conversation.buyer.id;
      }

      const message = await ctx.db.create({
        collection: "messages",
        data: {
          conversation: input.conversationId,
          sender: user.id,
          receiver: receiverId,
          content: input.content,
          tenant: tenantId,
        },
      });

      // Update last message in conversation
      await ctx.db.update({
        collection: "conversations",
        id: input.conversationId,
        data: {
          lastMessage: input.content,
        },
      });

      return message;
    }),

  getConversations: baseProcedure.query(async ({ ctx }) => {
    const headers = await getHeaders();
    const { user } = await ctx.db.auth({ headers });

    if (!user) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }

    const conversations = await ctx.db.find({
      collection: "conversations",
      where: {
        or: [{ buyer: { equals: user.id } }, { seller: { equals: user.id } }],
      },
      sort: "-updatedAt",
      depth: 2,
      limit: 50,
    });

    return conversations.docs;
  }),

  getUnreadCount: baseProcedure.query(async ({ ctx }) => {
    const headers = await getHeaders();
    const { user } = await ctx.db.auth({ headers });

    if (!user) {
      return 0;
    }

    const unread = await ctx.db.find({
      collection: "messages",
      where: {
        and: [{ receiver: { equals: user.id } }, { isRead: { equals: false } }],
      },
      limit: 1,
    });

    return unread.totalDocs;
  }),

  markAsRead: baseProcedure
    .input(z.object({ conversationId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const headers = await getHeaders();
      const { user } = await ctx.db.auth({ headers });

      if (!user) {
        throw new TRPCError({ code: "UNAUTHORIZED" });
      }

      await ctx.db.update({
        collection: "messages",
        where: {
          and: [
            { conversation: { equals: input.conversationId } },
            { receiver: { equals: user.id } },
            { isRead: { equals: false } },
          ],
        },
        data: {
          isRead: true,
        },
      });

      return { success: true };
    }),
});
