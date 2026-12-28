import { useState } from "react";

export function usePagination(items, pageSize = 10) {
  const list = Array.isArray(items) ? items : [];
  const listKey = `${list.length}:${list[0]?.id ?? ""}`;
  const [state, setState] = useState({ key: listKey, page: 1 });

  if (state.key !== listKey) setState({ key: listKey, page: 1 });

  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  const page = Math.min(state.page, totalPages);

  return {
    page,
    totalPages,
    pageSize,
    total: list.length,
    pageItems: list.slice((page - 1) * pageSize, page * pageSize),
    setPage: (next) => setState({ key: listKey, page: next }),
  };
}
