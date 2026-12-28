/**
 * ============================================
 * PUBLIC ROUTES
 * ============================================
 * 
 * Purpose: Public module route definitions (no authentication required)
 * Used by: Main App Router
 * 
 * Features:
 * - Publicly accessible routes (no auth required)
 * - Homepage for all visitors
 * - Authentication pages with AuthLayout
 * - Login, Register, Forgot Password flows
 * - Pending approval page for unapproved users
 * 
 * Dependencies:
 * - react-router-dom for routing
 * - Public page components
 * - AuthLayout for authentication pages
 * 
 * Routes:
 * - /                    → Home page (landing)
 * - /login               → Login page
 * - /register            → Registration page
 * - /forgot-password     → Password reset page
 * - /pending-approval    → User awaiting approval page
 * ============================================
 */


import { lazy } from "react";
import { Route } from "react-router-dom";

// ─── Public Pages ──────────────────────────────────────────────────────
import HomePage from "@/pages/public/HomePage";

// ─── Auth Pages ────────────────────────────────────────────────────────
import AuthLayout from "@/components/layouts/AuthLayout";
import Login from "@/pages/auth/Login";

const Register = lazy(() => import("@/pages/auth/Register"));
const ForgotPassword = lazy(() => import("@/pages/auth/ForgotPassword"));
const PendingApproval = lazy(() => import("@/pages/auth/PendingApproval"));

const PublicRoutes = (
  <>
    {/* Homepage - Public landing page */}
    <Route path="/" element={<HomePage />} />

    {/* Auth Pages - Login, Register, Forgot Password, Pending Approval */}
    <Route element={<AuthLayout />}>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/pending-approval" element={<PendingApproval />} />
    </Route>
  </>
);

export default PublicRoutes;