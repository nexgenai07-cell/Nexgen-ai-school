/**
 * Client side pagination for lists that are already loaded.
 */

import { useState } from "react";

/**
 * Splits a list into pages.
 *
 * @param {Array} items Complete list of records.
 * @param {number} [pageSize] Records shown per page.
 * @returns {object} Current page details and a function to change the page.
 */
export function usePagination(items, pageSize = 10) {
  const list = Array.isArray(items) ? items : [];
  // A signature of the list, used to notice when its contents have changed.
  const listKey = `${list.length}:${list[0]?.id ?? ""}`;
  const [state, setState] = useState({ key: listKey, page: 1 });

  // Return to the first page whenever the list changes, for example after filtering.
  if (state.key !== listKey) setState({ key: listKey, page: 1 });

  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  // Never allow the current page to exceed the last available page.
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
