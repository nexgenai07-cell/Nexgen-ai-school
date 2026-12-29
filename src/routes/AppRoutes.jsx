/**
 * Top level route configuration.
 *
 * Combines the public routes with the role based route groups. Every signed in
 * page is protected and shares the same dashboard layout.
 */

import { lazy } from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import DashboardLayout from "@/components/layouts/DashboardLayout";
import ProtectedRoute from "./ProtectedRoutes.jsx";
import PublicRoutes from "./PublicRoutes.jsx";
import AdminRoutesComponent from "./AdminRoutes.jsx";
import TeacherRoutes from "./TeacherRoutes.jsx";
import StudentRoutes from "./StudentRoutes.jsx";
import ParentRoutes from "./ParentRoutes.jsx";
import RoleRoute from "./RolesRoutes.jsx";

/** The AI workspace is loaded only when the user first opens it. */
const StaffHome = lazy(() => import("@/pages/staff/StaffHome"));
const AiWorkspacePage = lazy(() => import("@/pages/chat/AiWorkspacePage/AiWorkspacePage"));

/** Declares the complete route tree of the application. */
function AppRoutes() {
  return (
    <Routes>
      {PublicRoutes}

      <Route element={<ProtectedRoute />}>
        <Route element={<RoleRoute allowedRoles={["staff"]} />}>
          <Route path="/staff/dashboard" element={<StaffHome />} />
        </Route>

        <Route element={<DashboardLayout />}>
          {AdminRoutesComponent}
          {TeacherRoutes}
          {StudentRoutes}
          {ParentRoutes}
          
          <Route path="/ai-workspace" element={<AiWorkspacePage />} />
        </Route>
      </Route>

      <Route
        path="*"
        element={
          <Navigate
            to="/login"
            replace
          />
        }
      />
    </Routes>
  );
}

export default AppRoutes;
