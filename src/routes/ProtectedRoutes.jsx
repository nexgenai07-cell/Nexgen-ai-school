/**
 * Route guard for pages that require a signed in and approved user.
 */

import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

/**
 * Shows a loading state while authentication is in progress, redirects guests
 * to the login page and pending accounts to the approval page, and otherwise
 * renders the requested child route.
 */
function ProtectedRoute() {
  const { isAuthenticated, user, loading } = useSelector(
    (state) => state.auth
  );

  if (loading) {
    return <div className="flex flex-col md:flex-row items-center justify-center h-screen px-4 sm:px-6 lg:px-8">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.status === 'Pending') {
    return <Navigate to="/pending-approval" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
