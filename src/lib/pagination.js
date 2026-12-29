/**
 * Loads complete lists from the paginated backend.
 *
 * List endpoints return one page at a time. When a screen does not ask for a
 * particular page or size, the remaining pages are fetched and merged so tables,
 * filters and totals work on the full data set.
 */

const PAGE_SIZE = 100;

/** Upper bound that protects the daily request limit on very large lists. */
const MAX_PAGES = 20;

/** Marks list requests that should be completed and asks for the largest page. */
export const preparePagination = (config) => {
  if ((config.method || "get").toLowerCase() !== "get") return config;

  const params = config.params || {};
  const url = config.url || "";
  if (params.page || params.page_size || /[?&]page(_size)?=/.test(url)) return config;

  config.collectAllPages = true;
  config.params = { ...params, page_size: PAGE_SIZE };
  return config;
};

/** Fetches the remaining pages of a marked list response. */
export const collectPages = async (client, response) => {
  const { config, data } = response;
  if (!config.collectAllPages || !data?.next || !Array.isArray(data.results)) return response;

  const results = [...data.results];
  let next = data.next;

  for (let page = 2; next && page <= MAX_PAGES; page += 1) {
    const { data: pageData } = await client.get(config.url, {
      params: { ...config.params, page },
      signal: config.signal,
      skipErrorReport: config.skipErrorReport,
    });
    results.push(...pageData.results);
    next = pageData.next;
  }

  return { ...response, data: { ...data, results, next } };
};
