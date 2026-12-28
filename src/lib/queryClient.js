/**
 * Shared TanStack Query client that caches server data for the whole application.
 */

import { QueryClient } from "@tanstack/react-query";

/**
 * Default query behaviour: data stays fresh for a short period, a failed
 * request is retried once, and switching browser tabs does not refetch.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
