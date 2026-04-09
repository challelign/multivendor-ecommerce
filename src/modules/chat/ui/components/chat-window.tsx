"use client";

import { useEffect, useState, useRef } from "react";
import { useTRPC } from "@/trpc/client";
import { ablyClient } from "@/lib/ably";
import {
  ChatRoomProvider,
  useChatConnection,
  usePresence,
  usePresenceListener,
  useTyping,
} from "@ably/chat/react";
import { Button } from "@/components/ui/button";
import { Message, Product, User } from "@/payload-types";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";

interface ChatWindowProps {
  conversationId: string;
  currentUserId: string;
}

export const ChatWindow = (props: ChatWindowProps) => {
  return (
    <ChatRoomProvider name={`conversation-${props.conversationId}`}>
      <ChatWindowInternal {...props} />
    </ChatRoomProvider>
  );
};

const ChatWindowInternal = ({
  conversationId,
  currentUserId,
}: ChatWindowProps) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const [content, setContent] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Chat SDK Features
  const { currentStatus } = useChatConnection();
  usePresence(); // Join presence for this room
  const { presenceData } = usePresenceListener();
  const { currentlyTyping, keystroke, stop } = useTyping();

  const isOnline = currentStatus === "connected";
  const otherUserPresent = presenceData.some(
    (p) => p.clientId !== currentUserId,
  );

  // 1. Get Messages
  const { data: initialMessages, isLoading: isMessagesLoading } = useQuery({
    ...(trpc.chat.getMessages.queryOptions({
      conversationId: conversationId,
    }) as any),
  });

  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    if (initialMessages) {
      setMessages(initialMessages as any);
    }
  }, [initialMessages, conversationId]);

  // 2. Ably Subscription
  useEffect(() => {
    if (!conversationId) return;

    const channel = ablyClient?.channels.get(`conversation-${conversationId}`);

    const onMessage = (message: any) => {
      const newMessage = message.data as Message;
      setMessages((prev) => {
        // Avoid duplicates
        if (prev.find((m) => m.id === newMessage.id)) return prev;
        return [...prev, newMessage];
      });
    };

    channel?.subscribe("new-message", onMessage);

    return () => {
      channel?.unsubscribe("new-message", onMessage);
    };
  }, [conversationId]);

  // 3. Mark as Read
  const { mutate: markAsRead } = useMutation(
    trpc.chat.markAsRead.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [["chat", "getUnreadCount"]],
        });
        queryClient.invalidateQueries({
          queryKey: [["chat", "getConversations"]],
        });
      },
    }),
  );

  useEffect(() => {
    if (
      conversationId &&
      messages.some(
        (m) =>
          !m.isRead &&
          (typeof m.receiver === "string" ? m.receiver : m.receiver?.id) ===
            currentUserId,
      )
    ) {
      markAsRead({ conversationId });
      // Update locally to avoid redundant calls
      setMessages((prev) =>
        prev.map((msg) =>
          !msg.isRead &&
          (typeof msg.receiver === "string"
            ? msg.receiver
            : msg.receiver?.id) === currentUserId
            ? { ...msg, isRead: true }
            : msg,
        ),
      );
    }
  }, [conversationId, messages, currentUserId, markAsRead]);

  // 4. Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const { mutateAsync: sendMessageMutation } = useMutation(
    trpc.chat.sendMessage.mutationOptions(),
  );

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!content.trim() || !conversationId) return;

    const currentContent = content;
    setContent("");
    stop().catch(console.error); // Stop typing when sending

    try {
      // Find receiver (the person who is not me)
      // This is a bit simplified, ideally we'd pass receiverId or get it from conv
      // For now, we'll let the server handle it or pass a dummy and fix the procedure
      await sendMessageMutation({
        conversationId: conversationId,
        content: currentContent,
        receiverId: "", // The server should ideally resolve this from the conversation
      });
    } catch (error) {
      toast.error("Failed to send message");
      setContent(currentContent);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setContent(val);
    if (val.trim().length > 0) {
      keystroke().catch(console.error);
    } else {
      stop().catch(console.error);
    }
  };

  if (isMessagesLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="size-8 animate-spin text-neutral-400" />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 h-full bg-white overflow-hidden">
      {/* Header bar for presence and connection status */}
      <div className="px-4 py-2 bg-neutral-100 border-b flex justify-between items-center text-xs text-neutral-500">
        <div className="flex items-center gap-2">
          <span
            className={`size-2 rounded-full ${isOnline ? "bg-green-500" : "bg-red-500"}`}
          ></span>
          <span>{isOnline ? "Connected" : "Reconnecting..."}</span>
        </div>
        <div>
          {otherUserPresent ? (
            <span className="text-green-600 font-medium">
              Other user is online
            </span>
          ) : (
            <span className="text-neutral-400">Other user is offline</span>
          )}
        </div>
      </div>

      {/* Scrollable Message List */}
      <div className="flex-1 overflow-y-auto overscroll-contain p-4 md:p-6 bg-neutral-50/10">
        <div className="space-y-4 max-w-4xl mx-auto flex flex-col justify-end min-h-full">
          {messages.map((msg) => {
            const senderId =
              typeof msg.sender === "string" ? msg.sender : msg.sender?.id;
            const isMe = senderId === currentUserId;

            return (
              <div
                key={msg.id}
                className={`flex ${isMe ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] md:max-w-[70%] p-3 md:p-4 rounded-2xl shadow-sm border ${
                    isMe
                      ? "bg-black text-white rounded-br-none border-black"
                      : "bg-white text-neutral-800 rounded-bl-none border-neutral-100"
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {msg.content}
                  </p>
                  <span
                    className={`text-[10px] mt-1 block uppercase tracking-wider font-semibold opacity-50 text-right`}
                  >
                    {new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            );
          })}
          <div ref={scrollRef} className="pt-2" />
        </div>
      </div>

      {/* Typing Indicator area */}
      <div className="h-6 px-4 bg-white flex items-center">
        {currentlyTyping.size > 0 &&
          Array.from(currentlyTyping).some((id) => id !== currentUserId) && (
            <p className="text-[10px] text-neutral-500 animate-pulse">
              Someone is typing...
            </p>
          )}
      </div>

      {/* Input Area */}
      <div className="p-3 md:p-4 border-t bg-white shrink-0">
        <form
          onSubmit={handleSend}
          className="max-w-4xl mx-auto flex items-end gap-2 md:gap-3"
        >
          <Textarea
            placeholder="Type your message..."
            value={content}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            className="flex-1 min-h-[44px] md:min-h-[48px] max-h-32 px-5 md:px-6 py-2 md:py-3 rounded-2xl border-neutral-200 bg-neutral-50/50 focus:ring-black focus:border-neutral-300 resize-none overflow-y-auto"
          />
          <Button
            size="icon"
            type="submit"
            className="size-11 md:size-12 rounded-full bg-black hover:bg-neutral-800 shrink-0 shadow-lg mb-0.5"
          >
            <Send className="size-5" />
          </Button>
        </form>
        <p className="text-[10px] text-neutral-400 mt-2 text-center hidden md:block">
          Press <b>Enter</b> to send, <b>Shift + Enter</b> for new line
        </p>
      </div>
    </div>
  );
};
