/**
 * Routes of the staff portal, shared by general staff and HR staff.
 */
import { lazy } from "react";
import { Route } from "react-router-dom";
import RoleRoute from "./RolesRoutes.jsx";

const StaffHome = lazy(() => import("@/pages/staff/StaffHome"));
const StaffProfile = lazy(() => import("@/pages/staff/StaffProfile"));
const StaffSection = lazy(() => import("@/pages/staff/StaffSection"));

const SECTION_PATHS = [
  "transport",
  "library",
  "canteen",
  "security",
  "events",
  "hr",
  "messages",
  "notifications",
  "documents",
  "records",
  "logs",
];

const StaffRoutes = (
  <Route path="/staff" element={<RoleRoute allowedRoles={["staff"]} />}>
    <Route path="dashboard" element={<StaffHome />} />
    <Route path="profile" element={<StaffProfile />} />
    {SECTION_PATHS.map((path) => (
      <Route key={path} path={path} element={<StaffSection key={path} section={path} />} />
    ))}
  </Route>
);

export default StaffRoutes;
