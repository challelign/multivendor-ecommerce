"use client";

import { useEffect } from "react";
import { ablyClient } from "@/lib/ably";
import { toast } from "sonner";
import { useTRPC } from "@/trpc/client";
import { useQueryClient } from "@tanstack/react-query";
import { Message } from "@/payload-types";
import { useRouter } from "@/i18n/navigation";

interface NotificationListenerProps {
  currentUserId: string;
}

export const NotificationListener = ({
  currentUserId,
}: NotificationListenerProps) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const router = useRouter();

  useEffect(() => {
    if (!currentUserId || !ablyClient) return;

    const channel = ablyClient.channels.get(`user-${currentUserId}`);

    const onMessage = (message: any) => {
      const data = message.data as Message & {
        type?: string;
        senderName?: string;
      };
      // 1. Invalidate unread count query
      queryClient.invalidateQueries({
        queryKey: [["chat", "getUnreadCount"]],
      });

      // 2. Invalidate conversation list query
      queryClient.invalidateQueries({
        queryKey: [["chat", "getConversations"]],
      });

      // 3. Show notification toast if the message is from another user
      if (data.type === "chat-notification") {
        toast.info(`New message from ${data.senderName || "User"}`, {
          description: data.content,
          action: {
            label: "View",
            onClick: () => router.push("/messages"),
          },
          duration: 5000,
        });
      }
    };

    channel.subscribe("new-message", onMessage);

    return () => {
      channel.unsubscribe("new-message", onMessage);
    };
  }, [currentUserId, queryClient, trpc, router]);

  return null; // This component doesn't render anything
};
