/**
 * Asynchronous authentication actions used by the auth slice and the auth screens.
 */

import { createAsyncThunk } from "@reduxjs/toolkit";
import authService from "@/api/auth.api";
import { fetchCurrentAccount } from "@/api/account.api";
import { queryClient } from "@/lib/queryClient";
import { getApiErrorMessage } from "@/utils/apiError";
import { normalizeRole } from "@/lib/roles";

/**
 * Signs the user in and returns the verified account.
 * Rejects with a readable message that can be shown on the login form.
 */
export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      queryClient.clear();
      return await authService.login(credentials);
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error, "Login failed. Please check your credentials."));
    }
  }
);

/** Reads the account from the backend and stores the verified role in the session. */
const loadAccount = async () => {
  const session = authService.getAuthData();
  const account = await fetchCurrentAccount(authService.getToken(), session.role);
  const role = normalizeRole(account.role);
  const user = { ...session.user, ...account, role };
  authService.updateAuthData({ role, user });
  return { role, user };
};

/** Loads the current user's profile. */
export const fetchUserProfile = createAsyncThunk(
  "auth/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      return (await loadAccount()).user;
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error, "Failed to fetch profile"));
    }
  }
);

/** Confirms the role of a restored session before protected pages are shown. */
export const verifySession = createAsyncThunk(
  "auth/verifySession",
  async (_, { rejectWithValue }) => {
    try {
      return await loadAccount();
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error));
    }
  }
);

/** Renews the access token. The stored session is removed if renewal fails. */
export const refreshAccessToken = createAsyncThunk(
  "auth/refreshToken",
  async (_, { rejectWithValue }) => {
    try {
      const authData = JSON.parse(localStorage.getItem("auth_data") || "{}");
      const refreshToken = authData.refresh || localStorage.getItem("refresh_token");
      
      if (!refreshToken) {
        return rejectWithValue("No refresh token available");
      }
      
      const response = await authService.refreshToken(refreshToken);
      
      if (!response.access) {
        return rejectWithValue("Invalid refresh response");
      }
      
      authData.access = response.access;
      localStorage.setItem("auth_data", JSON.stringify(authData));
      localStorage.setItem("access_token", response.access);
      
      
      return response;
    } catch (error) {
      console.error("❌ Token refresh error:", error);
      
      localStorage.removeItem("auth_data");
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user_role");
      
      return rejectWithValue("Session expired - Please login again");
    }
  }
);

/** Creates a new account and returns the server response. */
export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      return await authService.register(userData);
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error, "Registration failed"));
    }
  }
);

/** Signs the user out and discards cached school data. */
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async () => {
    queryClient.clear();
    authService.logout();
    return null;
  }
);
