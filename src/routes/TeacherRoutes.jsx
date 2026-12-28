// src/routes/TeacherRoutes.jsx

/**
 * ============================================
 * TEACHER ROUTES - COMPLETE
 * ============================================
 */

import { lazy } from "react";
import { Route } from "react-router-dom";
import RoleRoute from "./RolesRoutes.jsx";

const TeacherDashboard = lazy(() => import("@/pages/teacher/TeacherDashboard"));
const TeacherAttendance = lazy(() => import("@/pages/teacher/TeacherAttendance"));
const TeacherAssignments = lazy(() => import("@/pages/teacher/TeacherAssignments"));
const TeacherGrades = lazy(() => import("@/pages/teacher/TeacherGrades"));
const TeacherTimetable = lazy(() => import("@/pages/teacher/TeacherTimetable"));
const TeacherStudents = lazy(() => import("@/pages/teacher/TeacherStudents"));
const TeacherExams = lazy(() => import("@/pages/teacher/TeacherExams"));
const TeacherBehaviorLogs = lazy(() => import("@/pages/teacher/TeacherBehaviorLogs"));
const TeacherPTM = lazy(() => import("@/pages/teacher/TeacherPTM"));
const TeacherComplaints = lazy(() => import("@/pages/teacher/TeacherComplaints"));
const TeacherMessages = lazy(() => import("@/pages/teacher/TeacherMessages"));
const TeacherNotifications = lazy(() => import("@/pages/teacher/TeacherNotifications"));
const TeacherEvents = lazy(() => import("@/pages/teacher/TeacherEvents"));
const TeacherProfile = lazy(() => import("@/pages/teacher/TeacherProfile"));
const TeacherSettings = lazy(() => import("@/pages/teacher/TeacherSettings"));
const TeacherSubmissions = lazy(() => import("@/pages/teacher/TeacherSubmissions"));
const TeacherLeaves = lazy(() => import("@/pages/teacher/TeacherLeaves"));
const TeacherPayroll = lazy(() => import("@/pages/teacher/TeacherPayroll"));
const TeacherPredictions = lazy(() => import("@/pages/teacher/TeacherPredictions"));
const TeacherRecommendations = lazy(() => import("@/pages/teacher/TeacherRecommendations"));

// ─── Existing Teacher Pages ────────────────────────────────────────────

// ─── New Teacher Pages ──────────────────────────────────────────────────

// ─── Placeholder Components for Missing Pages ──────────────────────────


// Placeholders for pages not yet created
// ✅ REMOVED: const TeacherLeaves = () => <PlaceholderPage title="Leave Management" />;
// const TeacherPayroll = () => <PlaceholderPage title="Payroll" />;
// const TeacherPredictions = () => <PlaceholderPage title="Predictions" />;
// const TeacherRecommendations = () => <PlaceholderPage title="Recommendations" />;

const TeacherRoutes = (
  <Route
    element={
      <RoleRoute allowedRoles={["Teacher"]} />
    }
  >
    {/* ─── Dashboard ────────────────────────────────────────────────── */}
    <Route path="/teacher/dashboard" element={<TeacherDashboard />} />

    {/* ─── Academic Management ────────────────────────────────────── */}
    <Route path="/teacher/attendance" element={<TeacherAttendance />} />
    <Route path="/teacher/assignments" element={<TeacherAssignments />} />
    <Route path="/teacher/marks-entry" element={<TeacherGrades />} />
    <Route path="/teacher/timetable" element={<TeacherTimetable />} />
    <Route path="/teacher/students" element={<TeacherStudents />} />
    <Route path="/teacher/exams" element={<TeacherExams />} />
    <Route path="/teacher/behavior-logs" element={<TeacherBehaviorLogs />} />
    <Route path="/teacher/ptm" element={<TeacherPTM />} />

    {/* ─── Submissions ────────────────────────────────────────────── */}
    <Route path="/teacher/submissions" element={<TeacherSubmissions />} />

    {/* ─── Communication ────────────────────────────────────────────── */}
    <Route path="/teacher/complaints" element={<TeacherComplaints />} />
    <Route path="/teacher/messages" element={<TeacherMessages />} />
    <Route path="/teacher/notifications" element={<TeacherNotifications />} />

    {/* ─── Events ────────────────────────────────────────────────────── */}
    <Route path="/teacher/events" element={<TeacherEvents />} />

    {/* ─── HR ────────────────────────────────────────────────────────── */}
    <Route path="/teacher/leaves" element={<TeacherLeaves />} />
    <Route path="/teacher/payroll" element={<TeacherPayroll />} />

    {/* ─── Analytics ────────────────────────────────────────────────── */}
    <Route path="/teacher/predictions" element={<TeacherPredictions />} />
    <Route path="/teacher/recommendations" element={<TeacherRecommendations />} />

    {/* ─── Profile & Settings ────────────────────────────────────── */}
    <Route path="/teacher/profile" element={<TeacherProfile />} />
    <Route path="/teacher/settings" element={<TeacherSettings />} />
  </Route>
);

export default TeacherRoutes;