/**
 * Redux slice holding the authentication state: the user, role, tokens,
 * loading flag and the latest error message.
 */

import { createSlice } from "@reduxjs/toolkit";
import { 
  loginUser, 
  registerUser, 
  logoutUser, 
  fetchUserProfile, 
  refreshAccessToken,
  verifySession
} from "./authThunks";

/**
 * Restores the session from local storage so a page reload keeps the user signed in.
 * Falls back to a signed out state if the stored value is damaged.
 */
const getInitialAuth = () => {
  try {
    const authData = JSON.parse(localStorage.getItem("auth_data") || "{}");
    const role = authData.role || localStorage.getItem("user_role") || null;
    
    return {
      isAuthenticated: !!authData.access,
      user: authData.user || null,
      role: role,
      accessToken: authData.access || null,
      refreshToken: authData.refresh || null,
      loading: false,
      error: null,
    };
  } catch {
    return {
      isAuthenticated: false,
      user: null,
      role: null,
      accessToken: null,
      refreshToken: null,
      loading: false,
      error: null,
    };
  }
};

const initialState = getInitialAuth();

/** Reducers for local state changes and for the results of the authentication thunks. */
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Removes the current error message.
    clearAuthError: (state) => {
      state.error = null;
    },
    // Merges the given values into the authentication state.
    setAuthState: (state, action) => {
      return { ...state, ...action.payload };
    },
    // Returns to the state captured when the application started.
    resetAuth: () => initialState,
    // Signs the user out and removes the stored session.
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.role = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.error = null;
      localStorage.removeItem("auth_data");
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user_role");
      localStorage.removeItem("user_id");
    },
    // Stores user details and any new tokens, and marks the user as signed in.
    setUser: (state, action) => {
      state.user = action.payload.user || state.user;
      state.role = action.payload.role || state.role;
      state.isAuthenticated = true;
      if (action.payload.access) {
        state.accessToken = action.payload.access;
      }
      if (action.payload.refresh) {
        state.refreshToken = action.payload.refresh;
      }
    },
  },
  /**
   * Handles the extra reducers operation.
   *
   * @param builder The builder value used by this request.
   */
  extraReducers: (builder) => {
    builder
      // Login lifecycle.
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.verified = true;
        state.accessToken = action.payload.access;
        state.refreshToken = action.payload.refresh;
        state.role = action.payload.role || null;
        state.user = action.payload.user || null;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.error = action.payload || "Login failed";
      });

    builder
      // Registration lifecycle. Registering does not sign the user in.
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Registration failed";
      });

    builder
      // Profile loading lifecycle.
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch profile";
      });

    builder
      // Token renewal: a failure means the session has expired, so the user is signed out.
      .addCase(refreshAccessToken.fulfilled, (state, action) => {
        state.accessToken = action.payload.access;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(refreshAccessToken.rejected, (state, action) => {
        state.isAuthenticated = false;
        state.accessToken = null;
        state.refreshToken = null;
        state.role = null;
        state.user = null;
        state.error = action.payload || "Session expired";
      });

    // Clear the state once logout has finished.
    builder
      .addCase(verifySession.fulfilled, (state, action) => {
        state.verified = true;
        state.role = action.payload.role;
        state.user = action.payload.user;
      })
      .addCase(verifySession.rejected, (state) => {
        // A temporary failure must not lock the user out; the backend still enforces access.
        state.verified = true;
      });

    builder.addCase(logoutUser.fulfilled, (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.role = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.error = null;
    });
  },
});

/** Actions for use in components. */
export const { 
  clearAuthError, 
  setAuthState, 
  resetAuth, 
  logout,
  setUser,
} = authSlice.actions;

/** Selectors that give components read access to the authentication state. */
export const selectAuth = (state) => state.auth;
/**
 * Selects is authenticated.
 */
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
/**
 * Selects user.
 */
export const selectUser = (state) => state.auth.user;
/**
 * Selects user role.
 */
export const selectUserRole = (state) => state.auth.role;
/**
 * Selects auth loading.
 */
export const selectAuthLoading = (state) => state.auth.loading;
/**
 * Selects auth error.
 */
export const selectAuthError = (state) => state.auth.error;
/**
 * Selects access token.
 */
export const selectAccessToken = (state) => state.auth.accessToken;

export default authSlice.reducer;
