"use client";

import { useState } from "react";
import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";
import { ConversationList } from "../components/conversation-list";
import { ChatWindow } from "../components/chat-window";
import { ArrowLeft, MessageSquare } from "lucide-react";
import Link from "next/link";
import { Tenant } from "@/payload-types";

export const MessagesView = () => {
  const trpc = useTRPC();
  const { data: session, isLoading: isSessionLoading } = useQuery(
    trpc.auth.session.queryOptions(),
  );
  const [selectedConvId, setSelectedConvId] = useState<string | null>(null);

  const { data: conversations, isLoading } = useQuery(
    trpc.chat.getConversations.queryOptions(),
  );

  if (isSessionLoading) {
    return <MessagesViewSkeleton />;
  }

  console.log(
    "[DATA_Conversetaion]",
    (conversations?.[0]?.tenant as any as Tenant)?.slug,
  );
  if (!session?.user) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100dvh-80px)] text-center p-4">
        <div className="size-16 rounded-2xl bg-neutral-50 flex items-center justify-center mb-6 border border-neutral-100 shadow-sm">
          <MessageSquare className="size-8 text-neutral-300" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Please sign in</h2>
        <p className="text-neutral-500 max-w-sm">
          You need to be logged in to view your messages and chat with sellers.
        </p>
      </div>
    );
  }

  // href={`/tenants/${(product.tenant as any as Tenant).slug}/products/${product.id}`}
  return (
    <div className="flex h-[calc(100dvh-80px)] lg:h-[calc(100dvh-80px)] bg-white overflow-hidden">
      {/* Sidebar */}
      <div className="w-full md:w-80 border-r flex flex-col shrink-0">
        <div className="p-6 border-b shrink-0">
          <Link
            href={`/tenants/${(conversations?.[0]?.tenant as any as Tenant)?.slug}`}
            className="group flex items-center gap-2 text-sm font-semibold text-neutral-500 hover:text-black transition-colors"
          >
            <ArrowLeft className="size-4 group-hover:translate-x-1 transition-transform" />{" "}
            Back to Store
          </Link>
          <h2 className="text-2xl font-bold tracking-tight">Messages</h2>
        </div>
        <div className="flex-1 overflow-hidden">
          <ConversationList
            selectedId={selectedConvId}
            onSelect={setSelectedConvId}
            currentUserId={session.user.id}
          />
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="hidden md:flex flex-1 flex-col overflow-hidden bg-neutral-50/10">
        {selectedConvId ? (
          <ChatWindow
            conversationId={selectedConvId}
            currentUserId={session.user.id}
          />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
            <div className="size-20 rounded-full bg-pink-50 flex items-center justify-center mb-6 border border-pink-100 shadow-sm">
              <MessageSquare className="size-10 text-pink-500" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Your Inbox</h2>
            <p className="text-neutral-500 max-w-sm text-sm">
              Select a conversation from the list to start chatting with buyers
              and sellers.
            </p>
          </div>
        )}
      </div>

      {/* Mobile Overlay (Only if selected) */}
      {selectedConvId && (
        <div className="fixed inset-0 h-dvh z-[60] bg-white md:hidden flex flex-col">
          <div className="p-4 border-b flex items-center gap-3 shrink-0">
            <button
              onClick={() => setSelectedConvId(null)}
              className="size-10 flex items-center justify-center rounded-full hover:bg-neutral-50 transition-colors"
            >
              <span className="text-xl">←</span>
            </button>
            <h2 className="font-bold">Chat</h2>
          </div>
          <div className="flex-1 overflow-hidden">
            <ChatWindow
              conversationId={selectedConvId}
              currentUserId={session.user.id}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export const MessagesViewSkeleton = () => {
  return (
    <div className="flex h-[calc(100dvh-80px)] lg:h-[calc(100dvh-80px)] bg-white overflow-hidden">
      {/* Sidebar Skeleton */}
      <div className="w-full md:w-80 border-r flex flex-col shrink-0">
        <div className="p-6 border-b shrink-0">
          <div className="h-8 w-32 bg-neutral-100 animate-pulse rounded-lg" />
        </div>
        <div className="flex-1 p-4 space-y-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex gap-3 p-2">
              <div className="size-12 rounded-full bg-neutral-100 animate-pulse shrink-0" />
              <div className="flex-1 space-y-2 py-1">
                <div className="h-4 w-2/3 bg-neutral-100 animate-pulse rounded" />
                <div className="h-3 w-full bg-neutral-50 animate-pulse rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Area Skeleton (Desktop) */}
      <div className="hidden md:flex flex-1 flex-col bg-neutral-50/10">
        <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-4">
          <div className="size-20 rounded-full bg-neutral-100 animate-pulse mb-2" />
          <div className="h-6 w-32 bg-neutral-100 animate-pulse rounded-lg" />
          <div className="h-4 w-64 bg-neutral-50 animate-pulse rounded" />
        </div>
      </div>
    </div>
  );
};
