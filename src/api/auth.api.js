/**
 * Authentication service.
 *
 * Handles login, registration, token renewal, profile loading and logout, and
 * keeps the session stored in the browser in step with the backend.
 */

import api from "@/lib/axiosInstance";
import { fetchCurrentAccount, fetchCurrentSchool } from "@/api/account.api";
import { getSelectedTenant } from "@/lib/tenant";
import { ROLE_LABELS, normalizeRole } from "@/lib/roles";

/** Groups every authentication request and session storage operation. */
class AuthService {
  /**
   * Signs the user in, verifies the account role and saves the session.
   * The session is discarded when the account does not match the selected role.
   */
  async login({ email, password, role: selectedRole }) {
    this.clearSession();

    const { data } = await api.post("/token/", { email, password });
    const { access, refresh } = data;
    if (!access || !refresh) {
      throw new Error("Invalid response from server: missing tokens");
    }

    const tenant = getSelectedTenant();
    this.updateAuthData({ access, refresh, tenant });

    try {
      const account = await fetchCurrentAccount(access, selectedRole);
      const role = normalizeRole(account.role);
      if (!role) throw new Error("This account type is not supported.");
      if (selectedRole && role !== selectedRole) {
        throw new Error(
          `This account is registered as ${ROLE_LABELS[role]}. Please select ${ROLE_LABELS[role]} to sign in.`
        );
      }

      const school = await fetchCurrentSchool().catch(() => null);
      const user = { email, ...account, role, school_name: school?.name || null };
      this.updateAuthData({ role, user, user_id: user.id });
      return { access, refresh, role, user };
    } catch (error) {
      this.clearSession();
      throw error;
    }
  }

  /** Removes the stored session while keeping the chosen school code. */
  clearSession() {
    ["auth_data", "access_token", "refresh_token", "user_role", "user", "user_id"].forEach((key) =>
      localStorage.removeItem(key)
    );
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("auth_data");
  }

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
    const response = await api.post("/register/", userData);
    return response.data;
  }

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
    this.clearSession();
    if (!window.location.pathname.includes("/login")) {
      window.location.href = "/login";
    }
  }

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
