"use client";

import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDistanceToNow } from "date-fns";
import { Product, User, Tenant } from "@/payload-types";
import { Loader2, ExternalLink } from "lucide-react";

interface ConversationListProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
  currentUserId: string;
}

export const ConversationList = ({
  selectedId,
  onSelect,
  currentUserId,
}: ConversationListProps) => {
  const trpc = useTRPC();
  const { data: conversations, isLoading } = useQuery(
    trpc.chat.getConversations.queryOptions(),
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="size-6 animate-spin text-neutral-400" />
      </div>
    );
  }

  if (!conversations?.length) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 text-center">
        <p className="text-neutral-500 text-sm">No conversations yet</p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto overscroll-contain">
      <div className="divide-y divide-neutral-100">
        {conversations.map((conv) => {
          const otherUser =
            (conv.buyer as User).id === currentUserId
              ? (conv.seller as User)
              : (conv.buyer as User);

          const product = conv.product as Product;
          const isActive = selectedId === conv.id;

          return (
            <button
              key={conv.id}
              onClick={() => onSelect(conv.id)}
              className={cn(
                "w-full p-4 flex gap-3 text-left transition-colors hover:bg-neutral-50",
                isActive &&
                  "bg-pink-50 hover:bg-pink-50 border-r-4 border-pink-500",
              )}
            >
              <Avatar className="size-12 border">
                <AvatarImage
                  src={(product?.image?.[0] as any)?.url || ""}
                  alt={product?.name}
                />
                <AvatarFallback>
                  {otherUser?.username?.[0] || "?"}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-semibold text-sm truncate">
                    {otherUser?.username || "Buyer user"}
                  </h4>
                  <span className="text-[10px] text-neutral-400 whitespace-nowrap">
                    {formatDistanceToNow(new Date(conv.updatedAt), {
                      addSuffix: true,
                    })}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-neutral-600 truncate mb-1">
                    {product?.name}
                  </p>

                  {product && (
                    <a
                      href={`/tenants/${(product.tenant as any as Tenant).slug}/products/${product.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pink-500 hover:text-pink-600 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="size-3" />
                    </a>
                  )}
                </div>

                <p className="text-xs text-neutral-400 truncate">
                  {conv.lastMessage || "No messages yet"}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
