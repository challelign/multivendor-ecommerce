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
import { Message, User } from "@/payload-types";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Textarea } from "@/components/ui/textarea";

interface ChatBoxProps {
  productId: string;
  sellerId: string;
  sellerName: string;
}

export const ChatBox = ({ productId, sellerId, sellerName }: ChatBoxProps) => {
  const trpc = useTRPC();
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // 1. Get current session
  const { data: sessionData } = useQuery(trpc.auth.session.queryOptions());
  const currentUserId = sessionData?.user?.id;

  // 1. Get or Create Conversation
  const { mutateAsync: getOrCreateConversation, isPending: isConvLoading } =
    useMutation(trpc.chat.getOrCreateConversation.mutationOptions());
  const [activeConvId, setActiveConvId] = useState<string | null>(null);

  // 0. Analytics Mutation
  const { mutate: logChatClick } = useMutation(trpc.analytics.logChatClick.mutationOptions());

  const handleStartChat = async () => {
    try {
      // Log the click for analytics
      logChatClick({ productId });
      
      const conv = await getOrCreateConversation({ sellerId, productId });
      if (conv) {
        setActiveConvId(conv.id);
        setIsOpen(true);
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to start chat");
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={handleStartChat}
        className="w-full bg-pink-500 hover:bg-pink-600 mt-4"
      >
        {isConvLoading ? <Loader2 className="animate-spin mr-2" /> : null}
        Chat with Seller
      </Button>
    );
  }

  if (!activeConvId) return null;

  return (
    <ChatRoomProvider name={`conversation-${activeConvId}`}>
      <ChatBoxContent
        activeConvId={activeConvId}
        setIsOpen={setIsOpen}
        sellerName={sellerName}
        sellerId={sellerId}
        currentUserId={currentUserId}
      />
    </ChatRoomProvider>
  );
};

function ChatBoxContent({
  activeConvId,
  setIsOpen,
  sellerName,
  sellerId,
  currentUserId,
}: any) {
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

  // 2. Get Messages
  const { data: initialMessages } = useQuery({
    ...(trpc.chat.getMessages.queryOptions({
      conversationId: activeConvId || "",
    }) as any),
    enabled: !!activeConvId,
  });

  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    if (initialMessages) {
      setMessages(initialMessages as any);
    }
  }, [initialMessages]);

  // 3. Ably Subscription
  useEffect(() => {
    if (!activeConvId) return;

    const channel = ablyClient?.channels.get(`conversation-${activeConvId}`);

    const onMessage = (message: any) => {
      const newMessage = message.data as Message;
      setMessages((prev) => [...prev, newMessage]);
    };

    channel?.subscribe("new-message", onMessage);

    return () => {
      channel?.unsubscribe("new-message", onMessage);
    };
  }, [activeConvId]);

  // 3.5 Mark as Read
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
      activeConvId &&
      messages.some(
        (m) =>
          !m.isRead &&
          (typeof m.receiver === "string" ? m.receiver : m.receiver?.id) ===
            currentUserId,
      )
    ) {
      markAsRead({ conversationId: activeConvId });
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
  }, [activeConvId, messages, currentUserId, markAsRead]);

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
    if (!content.trim() || !activeConvId) return;

    const currentContent = content;
    setContent("");
    stop().catch(console.error); // Stop typing when sending

    try {
      await sendMessageMutation({
        conversationId: activeConvId,
        content: currentContent,
        receiverId: sellerId,
      });
    } catch (error) {
      toast.error("Failed to send message");
      setContent(currentContent);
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 w-80 h-96 bg-white border border-neutral-200 rounded-lg shadow-xl flex flex-col z-50 overflow-hidden">
      <div className="p-3 bg-pink-500 text-white flex justify-between items-center shrink-0">
        <h3 className="font-semibold text-sm">Chat with {sellerName}</h3>
        <button
          onClick={() => setIsOpen(false)}
          className="text-white hover:text-neutral-200 text-xl font-bold"
        >
          ×
        </button>
      </div>

      <div className="px-3 py-1.5 bg-neutral-100 border-b flex justify-between items-center text-[10px] text-neutral-500 shrink-0">
        <div className="flex items-center gap-1.5">
          <span
            className={`size-1.5 rounded-full ${isOnline ? "bg-green-500" : "bg-red-500"}`}
          ></span>
          <span>{isOnline ? "Connected" : "Reconnecting"}</span>
        </div>
        <div>
          {otherUserPresent ? (
            <span className="text-green-600 font-medium">Online</span>
          ) : (
            <span className="text-neutral-400">Offline</span>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 overscroll-contain bg-neutral-50/50">
        <div className="space-y-3">
          {messages.map((msg) => {
            const isMe =
              (typeof msg.sender === "string" ? msg.sender : msg.sender?.id) ===
              currentUserId;
            return (
              <div
                key={msg.id}
                className={`flex ${isMe ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] p-2 rounded-2xl text-sm shadow-sm whitespace-pre-wrap ${
                    isMe
                      ? "bg-black text-white rounded-br-none"
                      : "bg-white text-neutral-800 border border-neutral-100 rounded-bl-none"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            );
          })}
          <div ref={scrollRef} />
        </div>
      </div>

      <div className="h-5 px-3 bg-white flex items-center shrink-0">
        {currentlyTyping.size > 0 &&
          Array.from(currentlyTyping).some((id) => id !== currentUserId) && (
            <p className="text-[10px] text-neutral-500 animate-pulse">
              Someone is typing...
            </p>
          )}
      </div>

      <form
        onSubmit={handleSend}
        className="p-3 border-t bg-white flex items-end gap-2 shrink-0"
      >
        <Textarea
          placeholder="Type a message..."
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          className="flex-1 min-h-[36px] max-h-24 text-xs rounded-xl bg-neutral-100 border-none focus:ring-black resize-none py-1.5 px-3"
        />
        <Button
          size="icon"
          type="submit"
          className="size-9 rounded-full bg-black hover:bg-neutral-800 transition-colors shrink-0 mb-0.5"
        >
          <Send className="size-4" />
        </Button>
      </form>
    </div>
  );
}
