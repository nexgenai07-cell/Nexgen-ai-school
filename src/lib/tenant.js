/**
 * School (tenant) resolution.
 *
 * Every backend request belongs to one school. A school subdomain decides the
 * school on its own; on any other host the school code chosen by the user is
 * used, with the configured default as the fallback.
 */

const STORAGE_KEY = "tenant_slug";
const SCHOOL_DOMAIN = ".nxgenai.pro";
const DEFAULT_SLUG = import.meta.env.VITE_TENANT_SLUG || "default-school";

/** Returns the school code taken from the subdomain, or null on other hosts. */
export const getSubdomainSlug = () => {
  const { hostname } = window.location;
  if (!hostname.endsWith(SCHOOL_DOMAIN)) return null;
  const slug = hostname.slice(0, -SCHOOL_DOMAIN.length);
  return slug && slug !== "www" ? slug : null;
};

/** Returns the school code to use for requests made before signing in. */
export const getSelectedTenant = () =>
  getSubdomainSlug() || localStorage.getItem(STORAGE_KEY) || DEFAULT_SLUG;

/** Remembers the school code entered on the sign in or registration screen. */
export const setSelectedTenant = (value) => {
  const slug = String(value || "").trim().toLowerCase();
  if (slug) localStorage.setItem(STORAGE_KEY, slug);
  else localStorage.removeItem(STORAGE_KEY);
};

/** Returns the school of the active session, so a signed in user never switches school. */
export const getRequestTenant = () => {
  try {
    const session = JSON.parse(localStorage.getItem("auth_data") || "{}");
    return session.tenant || getSelectedTenant();
  } catch {
    return getSelectedTenant();
  }
};
