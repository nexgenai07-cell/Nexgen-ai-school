/**
 * Route guard for pages that require a signed in and approved user.
 */

import { Navigate, Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { isAwaitingApproval } from "@/lib/approval";
import PageLoader from "@/components/shared/PageLoader";
import { verifySession } from "@/store/auth/authThunks";

/**
 * Shows a loading state while authentication is in progress, redirects guests
 * to the login page and pending accounts to the approval page, and otherwise
 * renders the requested child route.
 */
function ProtectedRoute() {
  const dispatch = useDispatch();
  const { isAuthenticated, verified, user, loading } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (isAuthenticated && !verified) dispatch(verifySession());
  }, [dispatch, isAuthenticated, verified]);

  if (loading) {
    return <div className="flex flex-col md:flex-row items-center justify-center h-screen px-4 sm:px-6 lg:px-8">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!verified) {
    return <PageLoader />;
  }

  if (isAwaitingApproval(user)) {
    return <Navigate to="/pending-approval" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
