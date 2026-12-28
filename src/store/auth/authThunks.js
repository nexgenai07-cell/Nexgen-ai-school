/**
 * Asynchronous authentication actions used by the auth slice and the auth screens.
 */

import { createAsyncThunk } from "@reduxjs/toolkit";
import authService from "@/api/auth.api";

/**
 * Signs the user in, saves the session and returns the user data.
 * Rejects with a readable message that can be shown on the login form.
 */
export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await authService.login(credentials);
      
      const access = response.access;
      const refresh = response.refresh;
      
      if (!access || !refresh) {
        console.error("❌ Missing tokens in response");
        return rejectWithValue("Invalid response from server: missing tokens");
      }
      
      const role = response.role || credentials.role || "student";
      
      const authData = {
        access: access,
        refresh: refresh,
        role: role,
        user: response.user || null,
      };
      
      localStorage.setItem("auth_data", JSON.stringify(authData));
      localStorage.setItem("access_token", access);
      localStorage.setItem("refresh_token", refresh);
      localStorage.setItem("user_role", role);
      
      if (response.user?.id) {
        localStorage.setItem("user_id", String(response.user.id));
      }
      
      
      return {
        access: access,
        refresh: refresh,
        role: role,
        user: response.user || { email: credentials.email },
      };
    } catch (error) {
      console.error("❌ Login error:", error);
      
      // Choose the most helpful message: server reply, network problem, or general error.
      let errorMessage = "Login failed. Please check your credentials.";
      
      if (error.response) {
        errorMessage = error.response.data?.detail || 
                       error.response.data?.message || 
                       error.response.data?.error ||
                       "Invalid email or password";
      } else if (error.request) {
        errorMessage = "Network error - Please check your connection";
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      return rejectWithValue(errorMessage);
    }
  }
);

/**
 * Loads the current user's profile. If loading fails, a placeholder profile is
 * returned so the interface can still be displayed.
 */
export const fetchUserProfile = createAsyncThunk(
  "auth/fetchProfile",
  async (_, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const role = auth.role || localStorage.getItem("user_role") || "student";
      
      const response = await authService.getProfile(role);
      
      if (!response) {
        return {
          id: 0,
          role_name: role,
          status: "Active",
          email: "",
        };
      }
      
      return response;
    } catch {
      const role = localStorage.getItem("user_role") || "student";
      return {
        id: 0,
        role_name: role,
        status: "Active",
      };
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
      const response = await authService.register(userData);
      return response;
    } catch (error) {
      const errorMessage = error.response?.data?.detail || 
                         error.response?.data?.message || 
                         "Registration failed";
      return rejectWithValue(errorMessage);
    }
  }
);

/** Requests a one time password for the given email address. */
export const requestOtp = createAsyncThunk(
  "auth/requestOtp",
  async (email, { rejectWithValue }) => {
    try {
      const response = await authService.requestOtp(email);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || "Failed to send OTP");
    }
  }
);

/** Starts the password reset process for the given email address. */
export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (email, { rejectWithValue }) => {
    try {
      const response = await authService.forgotPassword(email);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || "Failed to send reset email");
    }
  }
);

/** Verifies the one time password and sets the new password. */
export const confirmOtpAndReset = createAsyncThunk(
  "auth/confirmOtpAndReset",
  async ({ email, otp, newPassword }, { rejectWithValue }) => {
    try {
      const response = await authService.confirmOtpAndReset(email, otp, newPassword);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || "Failed to reset password");
    }
  }
);

/** Signs the user out through the authentication service. */
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async () => {
    authService.logout();
    return null;
  }
);
