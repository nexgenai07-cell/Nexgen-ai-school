/**
 * Shared Axios client for all backend requests.
 *
 * Adds the tenant header and access token to each request, renews an expired
 * access token using the refresh token, signs the user out when the session
 * cannot be recovered, and reports failed data loading to the user.
 */

import axios from "axios";
import { reportLoadError } from "@/utils/loadErrors";
import { getRequestTenant } from "@/lib/tenant";
import { collectPages, preparePagination } from "@/lib/pagination";
import { normalizeApiError } from "@/utils/apiError";

/** Backend base URL, configurable through an environment variable. */
const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

/** Preconfigured client with JSON headers and a request timeout. */
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
});

/** Endpoints used without a session. A saved token must never be sent to them. */
const PUBLIC_ENDPOINTS = ["/token/", "/token/refresh/", "/register/"];

/**
 * Reads the saved session from local storage.
 * Returns an empty object when nothing is stored or the value is not valid JSON.
 */
const getAuthData = () => {
  try {
    const data = localStorage.getItem("auth_data");
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
};

/** Returns the current access token, falling back to the standalone storage key. */
const getToken = () => {
  const authData = getAuthData();
  return authData.access || localStorage.getItem("access_token") || null;
};

/** Returns the current refresh token, falling back to the standalone storage key. */
const getRefreshToken = () => {
  const authData = getAuthData();
  return authData.refresh || localStorage.getItem("refresh_token") || null;
};

/** Removes every session related value so no stale login remains in the browser. */
const clearAuthData = () => {
  localStorage.removeItem("auth_data");
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("user_role");
  localStorage.removeItem("user");
  localStorage.removeItem("user_id");
  sessionStorage.removeItem("access_token");
};

/**
 * Request interceptor: identifies the school tenant and, when the user is
 * signed in, attaches the access token as a bearer token.
 */
api.interceptors.request.use(
  (config) => {
    const token = PUBLIC_ENDPOINTS.includes(config.url) ? null : getToken();

    config.headers["X-Tenant-Slug"] = getRequestTenant();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return preparePagination(config);
  },
  (error) => Promise.reject(error),
);

/**
 * Response interceptor: successful responses pass through unchanged, while
 * failures are logged and handled centrally.
 */
api.interceptors.response.use(
  (response) => collectPages(api, response),
  async (error) => {
    const originalRequest = error.config;
    const isPublicRequest = PUBLIC_ENDPOINTS.includes(originalRequest?.url);
    if (isPublicRequest) return Promise.reject(normalizeApiError(error));

    console.error(`❌ API Error:`, {
      url: originalRequest?.url,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
    });

    /**
     * An unauthorized response usually means the access token has expired.
     * The retry flag ensures each request is replayed only once, preventing loops.
     */
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = getRefreshToken();

      if (refreshToken) {
        try {
          /**
           * The plain Axios client is used on purpose, so a failed refresh request does
           * not pass through these interceptors again.
           */
          const response = await axios.post(
            `${API_BASE_URL}/token/refresh/`,
            { refresh: refreshToken },
            {
              headers: {
                "X-Tenant-Slug": getRequestTenant(),
                "Content-Type": "application/json",
              },
            },
          );

          const { access } = response.data;

          // Save the new token and repeat the original request with it.
          if (access) {
            const authData = getAuthData();
            authData.access = access;
            localStorage.setItem("auth_data", JSON.stringify(authData));
            localStorage.setItem("access_token", access);

            originalRequest.headers.Authorization = `Bearer ${access}`;
            return api(originalRequest);
          }
        } catch (refreshError) {
          console.error(
            "❌ Token refresh failed:",
            refreshError.response?.data || refreshError.message,
          );
        }
      } else {
        console.warn("⚠️ No refresh token available");
      }
    }

    // The session could not be recovered: clear it and send the user to the login page.
    normalizeApiError(error);

    if (error.response?.status === 401) {
      console.error("❌ Authentication failed, clearing auth data");
      clearAuthData();

      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }

    /**
     * Only failed data loading is reported here. Cancelled and unauthorized
     * requests are excluded, and save actions handle their own error messages.
     */
    if (
      originalRequest?.method === "get" &&
      !originalRequest.skipErrorReport &&
      !axios.isCancel(error) &&
      error.response?.status !== 401
    ) {
      reportLoadError();
    }

    return Promise.reject(error);
  },
);

export default api;
