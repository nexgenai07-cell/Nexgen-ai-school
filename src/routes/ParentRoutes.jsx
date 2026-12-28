/**
 * ============================================
 * PARENT ROUTES - UPDATED WITH COMBINED PAGES
 * ============================================
 */

import { lazy } from "react";
import { Route } from "react-router-dom";
import RoleRoute from "./RolesRoutes.jsx";

const ParentDashboard = lazy(() => import("@/pages/parent/ParentDashboard"));
const Attendance = lazy(() => import("@/pages/parent/Attendance"));
const Grades = lazy(() => import("@/pages/parent/Grades"));
const BehaviorLogs = lazy(() => import("@/pages/parent/BehaviorLogs"));
const ParentComplaint = lazy(() => import("@/pages/parent/ParentComplaint"));
const ParentNotification = lazy(() => import("@/pages/parent/ParentNotification"));
const FeesPayments = lazy(() => import("@/pages/parent/FeesPayments"));
const Events = lazy(() => import("@/pages/parent/Events"));
const ParentSettings = lazy(() => import("@/pages/parent/ParentSettings"));
const ParentStudentDetails = lazy(() => import("@/pages/parent/ParentStudentDetails"));
const ParentSecurity = lazy(() => import("@/pages/parent/ParentSecurity"));
const ParentFinance = lazy(() => import("@/pages/parent/ParentFinance"));
const ParentAnalytics = lazy(() => import("@/pages/parent/ParentAnalytics"));
const ParentProfile = lazy(() => import("@/pages/parent/ParentProfile"));
const ParentMessages = lazy(() => import("@/pages/parent/ParentMessages"));
const ParentCalendar = lazy(() => import("@/pages/parent/ParentCalendar"));
const ParentTransport = lazy(() => import("@/pages/parent/ParentTransport"));
const ParentLibrary = lazy(() => import("@/pages/parent/ParentLibrary"));
const ParentCanteen = lazy(() => import("@/pages/parent/ParentCanteen"));
const ParentPTM = lazy(() => import("@/pages/parent/ParentPTM"));
const ParentCertificates = lazy(() => import("@/pages/parent/ParentCertificates"));
const ParentSubmissions = lazy(() => import("@/pages/parent/ParentSubmissions"));
const ParentChat = lazy(() => import("@/pages/parent/ParentChat"));

// ─── Parent Pages ──────────────────────────────────────────────────────
// Core Pages

// Combined Pages (New)

// Optional Pages

const ParentRoutes = (
  <Route
    element={
      <RoleRoute allowedRoles={["Parent"]} />
    }
  >
    {/* ─── Dashboard ────────────────────────────────────────────────── */}
    <Route path="/parent/dashboard" element={<ParentDashboard />} />

    {/* ─── Child Management ────────────────────────────────────────── */}
    <Route path="/parent/attendance" element={<Attendance />} />
    <Route path="/parent/grades" element={<Grades />} />
    <Route path="/parent/behavior-logs" element={<BehaviorLogs />} />
    <Route path="/parent/student-details" element={<ParentStudentDetails />} />

    {/* ─── Communication ────────────────────────────────────────────── */}
    <Route path="/parent/complaints" element={<ParentComplaint />} />
    <Route path="/parent/notifications" element={<ParentNotification />} />
    <Route path="/parent/messages" element={<ParentMessages />} />

    {/* ─── Financial ────────────────────────────────────────────────── */}
    <Route path="/parent/fees" element={<FeesPayments />} />
    <Route path="/parent/finance" element={<ParentFinance />} />

    {/* ─── Security ────────────────────────────────────────────────── */}
    <Route path="/parent/security" element={<ParentSecurity />} />

    {/* ─── Analytics ────────────────────────────────────────────────── */}
    <Route path="/parent/analytics" element={<ParentAnalytics />} />

    {/* ─── Events ────────────────────────────────────────────────────── */}
    <Route path="/parent/events" element={<Events />} />
    <Route path="/parent/calendar" element={<ParentCalendar />} />

    {/* ─── Transport ────────────────────────────────────────────────── */}
    <Route path="/parent/transport" element={<ParentTransport />} />

    {/* ─── Library ──────────────────────────────────────────────────── */}
    <Route path="/parent/library" element={<ParentLibrary />} />

    {/* ─── Canteen ────────────────────────────────────────────────── */}
    <Route path="/parent/canteen" element={<ParentCanteen />} />

    {/* ─── PTM ────────────────────────────────────────────────────── */}
    <Route path="/parent/ptm" element={<ParentPTM />} />

    {/* ─── Certificates ────────────────────────────────────────────── */}
    <Route path="/parent/certificates" element={<ParentCertificates />} />

    {/* ─── Submissions ────────────────────────────────────────────── */}
    <Route path="/parent/submissions" element={<ParentSubmissions />} />

    {/* ─── Chat ────────────────────────────────────────────────────── */}
    <Route path="/parent/chat" element={<ParentChat />} />

    {/* ─── Profile & Settings ────────────────────────────────────── */}
    <Route path="/parent/profile" element={<ParentProfile />} />
    <Route path="/parent/settings" element={<ParentSettings />} />
  </Route>
);

export default ParentRoutes;