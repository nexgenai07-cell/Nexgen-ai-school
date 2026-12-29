/**
 * Authentication service.
 *
 * Handles login, registration, token renewal, profile loading and logout, and
 * keeps the session stored in the browser in step with the backend.
 */

import api from "@/lib/axiosInstance";

/** Groups every authentication request and session storage operation. */
class AuthService {
  /**
   * Signs the user in and saves the returned tokens, user and role.
   * Throws when the request fails or the response has no tokens.
   */
  async login(credentials) {
    try {
      const response = await api.post("/token/", {
        email: credentials.email,
        password: credentials.password,
      });

      const { access, refresh } = response.data;

      if (!access || !refresh) {
        throw new Error("Invalid response from server: missing tokens");
      }

      const user = response.data.user || null;
      // The role chosen on the login form takes priority over the role of the account.
      const role = credentials.role || user?.role || "student";

      const authData = {
        access,
        refresh,
        user: user,
        role: role,
        user_id: user?.id || null,
      };

      localStorage.setItem("auth_data", JSON.stringify(authData));
      localStorage.setItem("access_token", access);
      localStorage.setItem("refresh_token", refresh);
      localStorage.setItem("user_role", role);

      if (user?.id) {
        localStorage.setItem("user_id", String(user.id));
      }

      return {
        ...response.data,
        role: role,
      };
    } catch (error) {
      console.error("❌ Login error:", error.response?.data || error.message);
      throw error;
    }
  }

  // Exchanges a refresh token for a new access token and saves it.
  async refreshToken(refreshToken) {
    try {
      const response = await api.post("/token/refresh/", {
        refresh: refreshToken,
      });

      const { access } = response.data;

      if (access) {
        const authData = this.getAuthData();
        authData.access = access;
        localStorage.setItem("auth_data", JSON.stringify(authData));
        localStorage.setItem("access_token", access);
      }

      return response.data;
    } catch (error) {
      console.error("❌ Token refresh error:", error.response?.data || error.message);
      throw error;
    }
  }

  // Creates a new user account.
  async register(userData) {
    try {
      const response = await api.post("/register/", userData);
      return response.data;
    } catch (error) {
      console.error("❌ Register error:", error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * Loads the profile of the signed in user for the given role.
   * If the role specific endpoint does not exist, the general profile endpoint is
   * tried, and a minimal placeholder profile is returned as a last resort.
   */
  async getProfile(role) {
    try {
      const response = await api.get(`/users/${role}/me/`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        try {
          const response = await api.get("/users/me/");
          return response.data;
        } catch {
          console.warn("⚠️ Could not fetch profile, using fallback");
          return {
            id: 0,
            role_name: role || "student",
            status: "Active",
          };
        }
      }
      throw error;
    }
  }

  // Returns the stored session, or an empty object if it cannot be read.
  getAuthData() {
    try {
      const data = localStorage.getItem("auth_data");
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  }

  // Returns the current access token.
  getToken() {
    const authData = this.getAuthData();
    return authData.access || localStorage.getItem("access_token") || null;
  }

  // Returns the current refresh token.
  getRefreshToken() {
    const authData = this.getAuthData();
    return authData.refresh || localStorage.getItem("refresh_token") || null;
  }

  // Returns the role saved for the current session.
  getUserRole() {
    const authData = this.getAuthData();
    return authData.role || localStorage.getItem("user_role") || null;
  }

  // Reports whether an access token is present. The token is not verified here.
  isAuthenticated() {
    return !!this.getToken();
  }

  // Clears the stored session and redirects to the login page.
  logout() {
    localStorage.removeItem("auth_data");
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user_role");
    localStorage.removeItem("user");
    localStorage.removeItem("user_id");
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("auth_data");
    
    
    if (!window.location.pathname.includes("/login")) {
      window.location.href = "/login";
    }
  }

  // Merges new values into the session and keeps the standalone keys in step.
  updateAuthData(data) {
    const current = this.getAuthData();
    const updated = { ...current, ...data };
    localStorage.setItem("auth_data", JSON.stringify(updated));
    
    if (data.access) {
      localStorage.setItem("access_token", data.access);
    }
    if (data.refresh) {
      localStorage.setItem("refresh_token", data.refresh);
    }
    if (data.role) {
      localStorage.setItem("user_role", data.role);
    }
  }
}

/** A single shared instance is used across the application. */
export default new AuthService();

/** Changes the password of the signed in user. */
export const createChangePassword = (...args) =>
  api.post("/auth/change-password/", ...args);

/** Ends the user's sessions on all devices. */
export const createLogoutAll = (...args) =>
  api.post("/auth/logout-all/", ...args);
