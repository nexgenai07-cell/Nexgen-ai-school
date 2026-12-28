// src/routes/RolesRoutes.jsx
// ? CORRECT: No .jsx for package imports
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

function RoleRoute({ allowedRoles }) {
  // Get user from Redux
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  
  // Also check localStorage directly as fallback
  const authData = JSON.parse(localStorage.getItem("auth_data") || "{}");
  const userRole = authData.role || user?.role_name || user?.role || localStorage.getItem("user_role");
  
  // Check if user is authenticated
  const isLoggedIn = isAuthenticated || !!authData.access;
  
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // Check if user has any of the allowed roles
  const hasAllowedRole = allowedRoles.some(
    (role) => role.toLowerCase() === userRole?.toLowerCase()
  );

  if (!hasAllowedRole) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}

export default RoleRoute;