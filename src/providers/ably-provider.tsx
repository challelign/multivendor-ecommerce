"use client";

import React, { useMemo, useEffect } from "react";
import * as Ably from "ably";
import { ChatClient, LogLevel } from "@ably/chat";
import { ChatClientProvider } from "@ably/chat/react";
import { AblyProvider as ReactAblyProvider } from "ably/react";
import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { toast } from "sonner";

export function AblyChatProvider({ children }: { children: React.ReactNode }) {
  const trpc = useTRPC();

  // Fetch session data to get the logged-in user's ID for clientId
  const { data: sessionData } = useQuery(trpc.auth.session.queryOptions());

  const { realtimeClient, chatClient } = useMemo(() => {
    if (typeof window === "undefined") {
      return { realtimeClient: null, chatClient: null };
    }

    // We must provide a static clientId or one from the server.
    const clientId =
      sessionData?.user?.id ||
      "guest-" + Math.random().toString(36).substring(7);
    const clientKey = process.env.NEXT_PUBLIC_ABLY_API_KEY || "missing:key";

    const realtimeClient = new Ably.Realtime({
      key: clientKey,
      clientId: clientId,
    });

    const chatClient = new ChatClient(realtimeClient, {
      logLevel: LogLevel.Info,
    });

    return { realtimeClient, chatClient };
  }, [sessionData?.user?.id]);

  useEffect(() => {
    if (!realtimeClient) return;

    const handleConnectionChange = (stateChange: Ably.ConnectionStateChange) => {
      const { current, previous, reason } = stateChange;
      
      if (current === "suspended" || current === "failed") {
        toast.error("Chat connection lost. Reconnecting...", {
          description: reason?.message,
          id: "ably-connection-error", // Avoid duplicate toasts
        });
      } else if (current === "connected" && (previous === "suspended" || previous === "failed" || previous === "disconnected")) {
        toast.success("Chat reconnected!", {
          id: "ably-connection-error",
        });
      }
    };

    realtimeClient.connection.on(handleConnectionChange);

    return () => {
      realtimeClient.connection.off(handleConnectionChange);
    };
  }, [realtimeClient]);

  if (!realtimeClient || !chatClient) {
    return <>{children}</>;
  }

  return (
    <ReactAblyProvider client={realtimeClient}>
      <ChatClientProvider client={chatClient}>{children}</ChatClientProvider>
    </ReactAblyProvider>
  );
}
