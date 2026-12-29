/**
 * Route guard that limits a section of the application to specific user roles.
 */

import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

/** @param {string[]} allowedRoles Roles permitted to open the nested routes. */
function RoleRoute({ allowedRoles }) {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  
  // The saved session is checked first so access survives a page reload.
  const authData = JSON.parse(localStorage.getItem("auth_data") || "{}");
  const userRole = authData.role || user?.role_name || user?.role || localStorage.getItem("user_role");
  
  const isLoggedIn = isAuthenticated || !!authData.access;
  
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // Role names are compared without regard to letter case.
  const hasAllowedRole = allowedRoles.some(
    (role) => role.toLowerCase() === userRole?.toLowerCase()
  );

  if (!hasAllowedRole) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}

export default RoleRoute;
