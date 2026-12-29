/**
 * Reusable hook for loading and locally updating a list from the backend.
 */

import { useCallback } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

/** Normalises both paginated and plain responses into an array. */
const toList = (response) => {
  const data = response?.data?.results ?? response?.data;
  return Array.isArray(data) ? data : [];
};

/** A single constant keeps the empty list reference stable between renders. */
const emptyList = [];

/**
 * Fetches a list with TanStack Query.
 *
 * @param {string} key Cache key that identifies the list.
 * @param {Function} request Function that performs the API call.
 * @returns {object} The items, a cache setter, loading and error flags, and refetch.
 */
export function useListQuery(key, request) {
  const queryClient = useQueryClient();
  const { data = emptyList, isPending, isError, refetch } = useQuery({
    queryKey: [key],
    queryFn: async () => toList(await request()),
  });

  /**
   * Updates the cached list directly, accepting either a new array or an updater
   * function, so the screen changes without another request.
   */
  const setItems = useCallback(
    (update) =>
      queryClient.setQueryData([key], (current = emptyList) =>
        typeof update === "function" ? update(current) : update
      ),
    [queryClient, key]
  );

  return { items: data, setItems, loading: isPending, errored: isError, refetch };
}
