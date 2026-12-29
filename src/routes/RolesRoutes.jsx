/**
 * Route guard that limits a section of the application to specific user roles.
 */

import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { getHomePath, normalizeRole } from "@/lib/roles";

/**
 * Allows a page only for the listed roles. Other signed in users are sent to
 * their own dashboard.
 */
function RoleRoute({ allowedRoles }) {
  const { role, isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const userRole = normalizeRole(role);
  const hasAllowedRole = allowedRoles.some((item) => item.toLowerCase() === userRole);

  if (!hasAllowedRole) {
    return <Navigate to={getHomePath(userRole)} replace />;
  }

  return <Outlet />;
}

export default RoleRoute;
