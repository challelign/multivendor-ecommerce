"use client";

import React, { useEffect } from "react";
import { toast } from "sonner";

export function NetworkProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const checkConnectivity = async () => {
      try {
        // Try to fetch a small resource to verify actual internet access
        // We use a cache-busting query parameter to avoid false positives from cache
        const response = await fetch("/favicon.ico?t=" + Date.now(), {
          method: "HEAD",
          cache: "no-store",
        });
        return response.ok;
      } catch {
        return false;
      }
    };

    const handleOnline = async () => {
      const isActuallyOnline = await checkConnectivity();

      if (isActuallyOnline) {
        toast.success("Back online!", {
          id: "network-status",
          description: "Your internet connection has been restored.",
        });
      } else {
        // If the browser thinks we are online but fetch fails, keep the offline toast
        handleOffline();
      }
    };

    const handleOffline = () => {
      toast.error("You are offline", {
        id: "network-status",
        description: "Please check your internet connection.",
        duration: Infinity,
      });
    };

    // Listen for events
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Initial check on mount
    if (!navigator.onLine) {
      handleOffline();
    }

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return <>{children}</>;
}
