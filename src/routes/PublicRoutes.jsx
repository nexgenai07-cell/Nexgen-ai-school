/**
 * Routes that are available without signing in: the home page and the
 * authentication screens.
 */

import { lazy } from "react";
import { Route } from "react-router-dom";

import HomePage from "@/pages/public/HomePage";

import AuthLayout from "@/components/layouts/AuthLayout";
import Login from "@/pages/auth/Login";

/** Less frequently visited screens are loaded on demand to keep the first load small. */
const Register = lazy(() => import("@/pages/auth/Register"));
const ForgotPassword = lazy(() => import("@/pages/auth/ForgotPassword"));
const PendingApproval = lazy(() => import("@/pages/auth/PendingApproval"));

/**
 * Route elements exported as a fragment so they can be placed directly inside
 * the main route tree. Authentication screens share one layout.
 */
const PublicRoutes = (
  <>
    <Route path="/" element={<HomePage />} />

    <Route element={<AuthLayout />}>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/pending-approval" element={<PendingApproval />} />
    </Route>
  </>
);

export default PublicRoutes;
