import { CollectionConfig } from "payload";
import { isSuperAdmin } from "@/lib/access";
import { ablyServer } from "@/lib/ably";

export const Messages: CollectionConfig = {
  slug: "messages",
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation === "create") {
          try {
            const conversationId =
              typeof doc.conversation === "string"
                ? doc.conversation
                : doc.conversation.id;
            const receiverId =
              typeof doc.receiver === "string" ? doc.receiver : doc.receiver.id;

            const senderId =
              typeof doc.sender === "string" ? doc.sender : doc.sender.id;

            // Fetch sender info for the notification
            const sender = await req.payload.findByID({
              collection: "users",
              id: senderId as string,
            });

            const senderName = sender?.username || "User";

            // 1. Notify the specific conversation channel
            const conversationChannel = ablyServer.channels.get(`conversation-${conversationId}`);
            await conversationChannel.publish("new-message", doc);

            // 2. Notify the receiver's global channel for notifications
            const userChannel = ablyServer.channels.get(`user-${receiverId}`);
            await userChannel.publish("new-message", {
              ...doc,
              senderName,
              type: "chat-notification",
            });
          } catch (error) {
            console.error("Ably publish failed:", error);
          }
        }
      },
    ],
  },
  access: {
    read: ({ req }) => {
      if (isSuperAdmin(req.user)) return true;
      if (!req.user) return false;
      return {
        or: [
          {
            sender: {
              equals: req.user.id,
            },
          },
          {
            receiver: {
              equals: req.user.id,
            },
          },
        ],
      } as any;
    },
    create: ({ req }) => !!req.user,
    update: ({ req }) => isSuperAdmin(req.user),
    delete: ({ req }) => isSuperAdmin(req.user),
  },
  admin: {
    useAsTitle: "content",
    defaultColumns: ["sender", "receiver", "conversation", "createdAt"],
    group: "Marketplace",
  },
  fields: [
    {
      name: "conversation",
      type: "relationship",
      relationTo: "conversations",
      required: true,
      hasMany: false,
    },
    {
      type: "row",
      fields: [
        {
          name: "sender",
          type: "relationship",
          relationTo: "users",
          required: true,
          hasMany: false,
          admin: { width: "50%" },
        },
        {
          name: "receiver",
          type: "relationship",
          relationTo: "users",
          required: true,
          hasMany: false,
          admin: { width: "50%" },
        },
      ],
    },
    {
      name: "content",
      type: "textarea",
      required: true,
      localized: true,
    },
    {
      name: "isRead",
      type: "checkbox",
      defaultValue: false,
      admin: {
        position: "sidebar",
      },
    },
  ],
  timestamps: true,
};
