// src/routes/AdminRoutes.jsx

// ✅ CORRECT: No .jsx for package imports
import { lazy } from "react";
import { Route, Navigate } from "react-router-dom";
import RoleRoute from "./RolesRoutes.jsx";

// Core Admin Pages

// User Management

// Academics

// Assignments

// Exams

// Attendance

// PTM

// Finance

// HR

// Operations - Combined Pages

// Communication

// Documents

// System

// Insights

// ─── Import icons for sidebar routes ──────────────────────────────────
import {
  LayoutDashboard,
  Users,
  UserCog,
  UsersRound,
  Briefcase,
  UserCheck,
  School,
  Layers,
  BookOpen,
  Grid,
  ClipboardList,
  Calendar,
  FileCheck,
  BookMarked,
  Award,
  Clock,
  AlertCircle,
  DollarSign,
  Wallet,
  TrendingUp,
  Package,
  Building2,
  Bus,
  Library as LibraryIcon,
  Utensils,
  Shield,
  Bell,
  MessageSquare,
  Megaphone,
  CalendarDays,
  Sparkles,
  File,
  Database,
  Settings as SettingsIcon,
  Handshake,
  FolderOpen,
} from 'lucide-react';

const AiWorkspacePage = lazy(() => import("@/pages/chat/AiWorkspacePage/AiWorkspacePage"));
const AdminDashboard = lazy(() => import("@/pages/admin/AdminDashboard"));
const Settings = lazy(() => import("@/pages/admin/Settings"));
const UserProfileManagement = lazy(() => import("@/pages/admin/UserProfileManagement"));
const Students = lazy(() => import("@/pages/admin/Students"));
const Teachers = lazy(() => import("@/pages/admin/Teachers"));
const Parents = lazy(() => import("@/pages/admin/Parents"));
const Staff = lazy(() => import("@/pages/admin/Staff"));
const PendingApprovals = lazy(() => import("@/pages/admin/PendingApprovals"));
const Classes = lazy(() => import("@/pages/admin/Classes"));
const Subjects = lazy(() => import("@/pages/admin/Subjects"));
const Sections = lazy(() => import("@/pages/admin/Sections"));
const Rooms = lazy(() => import("@/pages/admin/Rooms"));
const ClassSubjects = lazy(() => import("@/pages/admin/ClassSubjects"));
const Timetable = lazy(() => import("@/pages/admin/Timetable"));
const Assignments = lazy(() => import("@/pages/admin/Assignments"));
const Submissions = lazy(() => import("@/pages/admin/Submissions"));
const Exams = lazy(() => import("@/pages/admin/Exams"));
const Results = lazy(() => import("@/pages/admin/Results"));
const Attendance = lazy(() => import("@/pages/admin/Attendance"));
const BehaviorLogs = lazy(() => import("@/pages/admin/BehaviorLogs"));
const PTM = lazy(() => import("@/pages/admin/PTM"));
const FeeManagement = lazy(() => import("@/pages/admin/FeeManagement"));
const Payments = lazy(() => import("@/pages/admin/Payments"));
const Expenses = lazy(() => import("@/pages/admin/Expenses"));
const InventoryManagement = lazy(() => import("@/pages/admin/InventoryManagement"));
const HR = lazy(() => import("@/pages/admin/HR"));
const Transport = lazy(() => import("@/pages/admin/Transport"));
const Library = lazy(() => import("@/pages/admin/Library"));
const Canteen = lazy(() => import("@/pages/admin/Canteen"));
const Security = lazy(() => import("@/pages/admin/Security"));
const AccessLogs = lazy(() => import("@/pages/admin/AccessLogs"));
const Visitors = lazy(() => import("@/pages/admin/Visitors"));
const NotificationManagement = lazy(() => import("@/pages/admin/NotificationManagement"));
const Messages = lazy(() => import("@/pages/admin/Messages"));
const Announcements = lazy(() => import("@/pages/admin/Announcements"));
const EventManagement = lazy(() => import("@/pages/admin/EventManagement"));
const ComplaintManagement = lazy(() => import("@/pages/admin/ComplaintManagement"));
const Documents = lazy(() => import("@/pages/admin/Documents"));
const SystemLogs = lazy(() => import("@/pages/admin/SystemLogs"));
const Analytics = lazy(() => import("@/pages/admin/Analytics"));
const Predictions = lazy(() => import("@/pages/admin/Predictions"));
const Reports = lazy(() => import("@/pages/admin/Reports"));

// ─── Sidebar Routes Configuration ──────────────────────────────────────
export const adminRoutes = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
  { label: "Users", icon: Users, path: "/admin/users" },
  { label: "Students", icon: Users, path: "/admin/students" },
  { label: "Teachers", icon: UserCog, path: "/admin/teachers" },
  { label: "Parents", icon: UsersRound, path: "/admin/parents" },
  { label: "Staff", icon: Briefcase, path: "/admin/staff" },
  { label: "User Approvals", icon: UserCheck, path: "/admin/user-approvals" },
  { label: "Classes", icon: School, path: "/admin/academics/classes" },
  { label: "Sections", icon: Layers, path: "/admin/academics/sections" },
  { label: "Subjects", icon: BookOpen, path: "/admin/academics/subjects" },
  { label: "Rooms", icon: Grid, path: "/admin/academics/rooms" },
  { label: "Class Subjects", icon: ClipboardList, path: "/admin/academics/class-subjects" },
  { label: "Timetable", icon: Calendar, path: "/admin/academics/timetable" },
  { label: "Assignments", icon: ClipboardList, path: "/admin/assignments" },
  { label: "Submissions", icon: FileCheck, path: "/admin/submissions" },
  { label: "Exams", icon: BookMarked, path: "/admin/exams" },
  { label: "Results", icon: Award, path: "/admin/results" },
  { label: "Attendance", icon: Clock, path: "/admin/attendance" },
  { label: "Behavior Logs", icon: AlertCircle, path: "/admin/behavior-logs" },
  { label: "PTM", icon: Handshake, path: "/admin/ptm" },
  { label: "Fees", icon: DollarSign, path: "/admin/fees" },
  { label: "Payments", icon: Wallet, path: "/admin/payments" },
  { label: "Expenses", icon: TrendingUp, path: "/admin/expenses" },
  { label: "Inventory", icon: Package, path: "/admin/inventory" },
  { label: "HR", icon: Building2, path: "/admin/hr" },
  { label: "Transport", icon: Bus, path: "/admin/transport" },
  { label: "Library", icon: LibraryIcon, path: "/admin/library" },
  { label: "Canteen", icon: Utensils, path: "/admin/canteen" },
  { label: "Security", icon: Shield, path: "/admin/security" },
  { label: "Access Logs", icon: Shield, path: "/admin/access-logs" },
  { label: "Visitors", icon: Users, path: "/admin/visitors" },
  { label: "Notifications", icon: Bell, path: "/admin/notifications" },
  { label: "Messages", icon: MessageSquare, path: "/admin/messages" },
  { label: "Announcements", icon: Megaphone, path: "/admin/announcements" },
  { label: "Events", icon: CalendarDays, path: "/admin/events" },
  { label: "Complaints", icon: AlertCircle, path: "/admin/complaints" },
  { label: "Documents", icon: FolderOpen, path: "/admin/documents" },
  { label: "Analytics", icon: Sparkles, path: "/admin/analytics" },
  { label: "Predictions", icon: Sparkles, path: "/admin/predictions" },
  { label: "Reports", icon: File, path: "/admin/reports" },
  { label: "System", icon: Database, path: "/admin/system-logs" },
  { label: "Settings", icon: SettingsIcon, path: "/admin/settings" },
];

// ─── React Router Routes ──────────────────────────────────────────────
const AdminRoutesComponent = (
  <Route path="/admin" element={<RoleRoute allowedRoles={["admin"]} />}>
    <Route path="ai-chat" element={<AiWorkspacePage />} />
    <Route index element={<Navigate to="/admin/dashboard" replace />} />
    <Route path="dashboard" element={<AdminDashboard />} />
    <Route path="users" element={<UserProfileManagement />} />
    <Route path="students" element={<Students />} />
    <Route path="teachers" element={<Teachers />} />
    <Route path="parents" element={<Parents />} />
    <Route path="staff" element={<Staff />} />
    <Route path="user-approvals" element={<PendingApprovals />} />
    <Route path="academics/classes" element={<Classes />} />
    <Route path="academics/subjects" element={<Subjects />} />
    <Route path="academics/sections" element={<Sections />} />
    <Route path="academics/rooms" element={<Rooms />} />
    <Route path="academics/class-subjects" element={<ClassSubjects />} />
    <Route path="academics/timetable" element={<Timetable />} />
    <Route path="assignments" element={<Assignments />} />
    <Route path="submissions" element={<Submissions />} />
    <Route path="exams" element={<Exams />} />
    <Route path="results" element={<Results />} />
    <Route path="attendance" element={<Attendance />} />
    <Route path="behavior-logs" element={<BehaviorLogs />} />
    <Route path="ptm" element={<PTM />} />
    <Route path="fees" element={<FeeManagement />} />
    <Route path="payments" element={<Payments />} />
    <Route path="expenses" element={<Expenses />} />
    <Route path="inventory" element={<InventoryManagement />} />
    <Route path="hr" element={<HR />} />
    <Route path="transport" element={<Transport />} />
    <Route path="library" element={<Library />} />
    <Route path="canteen" element={<Canteen />} />
    <Route path="security" element={<Security />} />
    <Route path="access-logs" element={<AccessLogs />} />
    <Route path="visitors" element={<Visitors />} />
    <Route path="notifications" element={<NotificationManagement />} />
    <Route path="messages" element={<Messages />} />
    <Route path="announcements" element={<Announcements />} />
    <Route path="events" element={<EventManagement />} />
    <Route path="complaints" element={<ComplaintManagement />} />
    <Route path="documents" element={<Documents />} />
    <Route path="analytics" element={<Analytics />} />
    <Route path="predictions" element={<Predictions />} />
    <Route path="reports" element={<Reports />} />
    <Route path="system-logs" element={<SystemLogs />} />
    <Route path="settings" element={<Settings />} />
    <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
  </Route>
);

export default AdminRoutesComponent;