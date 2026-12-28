import { useCallback } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

const toList = (response) => {
  const data = response?.data?.results ?? response?.data;
  return Array.isArray(data) ? data : [];
};

const emptyList = [];

export function useListQuery(key, request) {
  const queryClient = useQueryClient();
  const { data = emptyList, isPending, isError, refetch } = useQuery({
    queryKey: [key],
    queryFn: async () => toList(await request()),
  });

  const setItems = useCallback(
    (update) =>
      queryClient.setQueryData([key], (current = emptyList) =>
        typeof update === "function" ? update(current) : update
      ),
    [queryClient, key]
  );

  return { items: data, setItems, loading: isPending, errored: isError, refetch };
}
