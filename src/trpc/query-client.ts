import {
  defaultShouldDehydrateQuery,
  MutationCache,
  QueryCache,
  QueryClient,
} from "@tanstack/react-query";
import superjson from "superjson";
import { toast } from "sonner";

export function makeQueryClient() {
  return new QueryClient({
    queryCache: new QueryCache({
      onError: (error, query) => {
        // Only show toast if the query explicitly wants it or for specific network errors
        if (query.meta?.errorMessage || (error instanceof Error && error.message.includes("Failed to fetch"))) {
          toast.error((query.meta?.errorMessage as string) || "Network error. Please check your connection.");
        }
      },
    }),
    mutationCache: new MutationCache({
      onError: (error, _variables, _context, mutation) => {
        // Show toast for all mutation errors unless explicitly disabled
        if (mutation.meta?.showToast !== false) {
          toast.error(
            (mutation.meta?.errorMessage as string) || 
            (error instanceof Error ? error.message : "Something went wrong. Please try again.")
          );
        }
      },
    }),
    defaultOptions: {
      queries: {
        staleTime: 30 * 1000,
        retry: 1,
      },
      dehydrate: {
        serializeData: superjson.serialize,
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === "pending",
      },
      hydrate: {
        deserializeData: superjson.deserialize,
      },
    },
  });
}
