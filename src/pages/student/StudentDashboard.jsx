// src/modules/student/pages/StudentDashboard.jsx

/**
 * ============================================
 * STUDENT DASHBOARD - ENHANCED ATTENDANCE GRAPH
 * ============================================
 * 
 * Features:
 * - Enhanced attendance graph with filters
 * - Filter by: All, Present, Absent, Late
 * - Interactive bar chart with hover details
 * - Monthly view with statistics
 * - Smooth animations
 * ============================================
 */

import { EmptyState } from "@/components/shared/ListState";
import { useRef, useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Clock, CalendarDays, BookOpen, Award, FileText, Bell, GraduationCap, Activity, Wallet, Library, Zap, CreditCard, RefreshCw, Users, School, Calendar } from "lucide-react";

import PageHeader from "@/components/layouts/PageHeader";
import {
  fetchProfile,
  fetchAttendance,
  fetchResults,
  fetchAssignments,
  fetchFees,
  fetchBookIssues,
  fetchEvents,
  fetchParticipations,
  fetchNotifications,
  fetchExams,
} from "@/store/student/studentThunks";
import { selectStudentProfile, selectStudentAttendance, selectStudentResults, selectStudentAssignments, selectStudentFees, selectStudentBookIssues, selectStudentParticipations, selectStudentNotifications, selectStudentLoading } from "@/store/student/studentSlice";
import { getUserName, getClassName, getParentName } from "@/components/student/dashboard/utils";
import Toast from "@/components/student/dashboard/Toast";
import DashboardSkeleton from "@/components/student/dashboard/DashboardSkeleton";
import StatCard from "@/components/student/dashboard/StatCard";
import EnhancedAttendanceChart from "@/components/student/dashboard/EnhancedAttendanceChart";
import GradeChart from "@/components/student/dashboard/GradeChart";
import QuickAction from "@/components/student/dashboard/QuickAction";
import RecentActivityItem from "@/components/student/dashboard/RecentActivityItem";


// ─── Main Component ────────────────────────────────────────────────────

export default function StudentDashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const profile = useSelector(selectStudentProfile);
  const attendanceState = useSelector(selectStudentAttendance);
  const resultsState = useSelector(selectStudentResults);
  const assignments = useSelector(selectStudentAssignments);
  const fees = useSelector(selectStudentFees);
  const bookIssues = useSelector(selectStudentBookIssues);
  const participations = useSelector(selectStudentParticipations);
  const notifications = useSelector(selectStudentNotifications);
  const loading = useSelector(selectStudentLoading);

  const containerRef = useRef(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toast, setToast] = useState(null);
  const [animatedStats, setAnimatedStats] = useState({
    attendance: 0,
    gpa: 0,
  });

  // ─── Load Data ──────────────────────────────────────────────────────
  const loadData = useCallback(async () => {
    try {
      await Promise.all([
        dispatch(fetchProfile()).unwrap(),
        dispatch(fetchAttendance()).unwrap(),
        dispatch(fetchResults()).unwrap(),
        dispatch(fetchAssignments()).unwrap(),
        dispatch(fetchFees()).unwrap(),
        dispatch(fetchBookIssues()).unwrap(),
        dispatch(fetchEvents()).unwrap(),
        dispatch(fetchParticipations()).unwrap(),
        dispatch(fetchNotifications()).unwrap(),
        dispatch(fetchExams()).unwrap(),
      ]);
    } catch (err) {
      console.error("Error loading dashboard data:", err);
      setToast({ message: "Failed to load dashboard data", type: "error" });
    }
  }, [dispatch]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ─── Refresh ──────────────────────────────────────────────────────
  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadData();
    setIsRefreshing(false);
    setToast({ message: "Dashboard refreshed", type: "info" });
  };

  // ─── GSAP Animations ──────────────────────────────────────────────
  useEffect(() => {
    if (loading) return;

    const ctx = gsap.context(() => {
      const sections = containerRef.current?.querySelectorAll('.animate-section') || [];
      if (sections.length > 0) {
        gsap.fromTo(
          sections,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.08 }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [loading]);

  // ─── Extract Data ──────────────────────────────────────────────────
  const attendanceData = useMemo(() => {
    let data = [];
    if (Array.isArray(attendanceState)) {
      data = attendanceState;
    } else if (attendanceState?.results) {
      data = attendanceState.results;
    } else if (attendanceState?.data) {
      data = attendanceState.data;
    }
    return data;
  }, [attendanceState]);

  const resultsData = useMemo(() => {
    let data = [];
    if (Array.isArray(resultsState)) {
      data = resultsState;
    } else if (resultsState?.results) {
      data = resultsState.results;
    } else if (resultsState?.data) {
      data = resultsState.data;
    }
    return data;
  }, [resultsState]);

  // ─── Calculate Stats ──────────────────────────────────────────────
  const stats = useMemo(() => {
    // ─── Attendance ────────────────────────────────────────────────
    const totalDays = attendanceData.length || 0;
    const presentDays = attendanceData.filter(a => 
      a.status === 'present' || a.status === 'Present'
    ).length || 0;
    const absentDays = attendanceData.filter(a => 
      a.status === 'absent' || a.status === 'Absent'
    ).length || 0;
    const lateDays = attendanceData.filter(a => 
      a.status === 'late' || a.status === 'Late'
    ).length || 0;
    const attendancePercent = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

    // Monthly data with status
    const monthlyMap = {};
    attendanceData.forEach(a => {
      if (a.date) {
        const month = new Date(a.date).toLocaleString('default', { month: 'short' });
        if (!monthlyMap[month]) {
          monthlyMap[month] = { present: 0, absent: 0, late: 0, total: 0 };
        }
        monthlyMap[month].total++;
        const status = a.status?.toLowerCase() || 'present';
        if (status === 'present') monthlyMap[month].present++;
        else if (status === 'absent') monthlyMap[month].absent++;
        else if (status === 'late') monthlyMap[month].late++;
      }
    });
    
    const monthlyData = Object.entries(monthlyMap).map(([month, d]) => {
      const percentage = d.total > 0 ? Math.round((d.present / d.total) * 100) : 0;
      let status = 'present';
      if (percentage < 50) status = 'absent';
      else if (percentage < 75) status = 'late';
      return {
        month,
        percentage,
        status,
        present: d.present,
        absent: d.absent,
        late: d.late,
        total: d.total,
      };
    });

    // ─── Results ────────────────────────────────────────────────────
    const subjects = resultsData.map(r => ({
      name: r.exam?.name || r.exam_name || r.subject_name || "Exam",
      marks: r.marks_obtained || 0,
      total_marks: r.exam?.total_marks || r.total_marks || 100,
    }));
    const totalMarks = subjects.reduce((sum, s) => sum + s.marks, 0);
    const totalPossible = subjects.reduce((sum, s) => sum + s.total_marks, 0);
    const gpa = totalPossible > 0 ? Number(((totalMarks / totalPossible) * 4).toFixed(2)) : 0;

    // ─── Assignments ────────────────────────────────────────────────
    const assignmentList = Array.isArray(assignments) ? assignments : [];
    const submittedCount = assignmentList.filter(a => 
      a.status === 'submitted' || a.status === 'graded' || a.status === 'completed'
    ).length;
    const pendingCount = assignmentList.filter(a => 
      a.status === 'pending' || a.status === 'active' || !a.status
    ).length;

    // ─── Fees ──────────────────────────────────────────────────────
    const feeList = Array.isArray(fees) ? fees : [];
    const paidFees = feeList.filter(f => f.status === 'paid' || f.status === 'Paid').length;
    const totalFees = feeList.length;
    const totalFeeAmount = feeList.reduce((sum, f) => sum + (parseFloat(f.amount) || 0), 0);
    const paidFeeAmount = feeList.filter(f => f.status === 'paid' || f.status === 'Paid')
      .reduce((sum, f) => sum + (parseFloat(f.amount) || 0), 0);

    // ─── Books ──────────────────────────────────────────────────────
    const bookList = Array.isArray(bookIssues) ? bookIssues : [];
    const issuedBooks = bookList.filter(b => b.status === 'issued' || b.status === 'Issued').length;
    const overdueBooks = bookList.filter(b => {
      if (b.status !== 'issued' && b.status !== 'Issued') return false;
      return new Date(b.due_date) < new Date();
    }).length;

    // ─── Events ─────────────────────────────────────────────────────
    const participationList = Array.isArray(participations) ? participations : [];
    const notificationList = Array.isArray(notifications) ? notifications : [];

    return {
      attendancePercent,
      totalDays,
      presentDays,
      absentDays,
      lateDays,
      monthlyData,
      subjects,
      gpa,
      totalResults: subjects.length,
      submittedAssignments: submittedCount,
      pendingAssignments: pendingCount,
      totalFees,
      paidFees,
      unpaidFees: totalFees - paidFees,
      totalFeeAmount,
      paidFeeAmount,
      totalBooks: bookList.length,
      issuedBooks,
      overdueBooks,
      eventsAttended: participationList.length,
      unreadNotifications: notificationList.filter(n => !n.is_read).length,
    };
  }, [attendanceData, resultsData, assignments, fees, bookIssues, participations, notifications]);

  // ─── Get student info ──────────────────────────────────────────────
  const studentName = getUserName(profile) || "Student";
  const firstName = studentName.split(' ')[0] || "Student";
  const classDisplay = getClassName(profile) || "Class";
  const parentName = getParentName(profile);

  // ─── Recent Activity ──────────────────────────────────────────────
  const recentItems = useMemo(() => {
    const items = [];
    
    const assignmentList = Array.isArray(assignments) ? assignments : [];
    assignmentList.forEach(a => {
      items.push({ ...a, _type: 'assignment' });
    });
    
    const notificationList = Array.isArray(notifications) ? notifications : [];
    notificationList.forEach(n => {
      items.push({ ...n, _type: 'notification' });
    });
    
    const participationList = Array.isArray(participations) ? participations : [];
    participationList.forEach(p => {
      items.push({ ...p, _type: 'participation' });
    });
    
    items.sort((a, b) => {
      const dateA = a.created_at || a.due_date || a.event?.event_date || '';
      const dateB = b.created_at || b.due_date || b.event?.event_date || '';
      return new Date(dateB) - new Date(dateA);
    });
    
    return items.slice(0, 5);
  }, [assignments, notifications, participations]);

  // ─── Animate Stats ────────────────────────────────────────────────
  useEffect(() => {
    if (loading) return;
    
    if (stats.attendancePercent) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: stats.attendancePercent,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: () => {
          setAnimatedStats(prev => ({ ...prev, attendance: Math.round(obj.val) }));
        }
      });
    }
    
    if (stats.gpa) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: stats.gpa,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: () => {
          setAnimatedStats(prev => ({ ...prev, gpa: Number(obj.val).toFixed(2) }));
        }
      });
    }
  }, [loading, stats.attendancePercent, stats.gpa]);

  // ─── Quick Actions ──────────────────────────────────────────────
  const quickActions = [
    { icon: BookOpen, label: 'My Classes', color: 'indigo', path: '/student/timetable' },
    { icon: CalendarDays, label: 'Timetable', color: 'purple', path: '/student/timetable' },
    { icon: FileText, label: 'Submissions', color: 'amber', path: '/student/submissions' },
    { icon: Award, label: 'Report Card', color: 'emerald', path: '/student/report-card' },
    { icon: Wallet, label: 'Fees', color: 'blue', path: '/student/fees' },
    { icon: Library, label: 'Library', color: 'rose', path: '/student/library' },
  ];

  // ─── Loading State ──────────────────────────────────────────────
  if (loading && !profile) {
    return <DashboardSkeleton />;
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        <AnimatePresence>
          {toast && <Toast {...toast} onClose={() => setToast(null)} />}
        </AnimatePresence>

        {/* ─── Page Header ──────────────────────────────────────────── */}
        <PageHeader
          title="Dashboard"
          subtitle={`Welcome back, ${firstName}! Here's your academic overview`}
          breadcrumbs={["Student", "Dashboard"]}
          bgColor="bg-indigo-50"
          actions={
            <div className="flex items-center gap-3 flex-wrap">
              {parentName && (
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/80 rounded-lg text-xs font-medium text-indigo-700">
                  <Users className="h-3.5 w-3.5" />
                  Parent: {parentName}
                </span>
              )}
              <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/80 rounded-lg text-xs font-medium text-indigo-700">
                <School className="h-3.5 w-3.5" />
                {classDisplay}
              </span>
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-700 bg-white/80 rounded-xl hover:bg-white transition-all disabled:opacity-50"
              >
                <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
                Refresh
              </button>
            </div>
          }
        />

        {/* ─── Stats Row ────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Attendance"
            value={`${animatedStats.attendance || stats.attendancePercent}%`}
            subtitle={`${stats.presentDays}/${stats.totalDays} days`}
            icon={Activity}
            color="indigo"
            delay={0.05}
            trend={stats.attendancePercent > 75 ? 5 : -3}
            onClick={() => navigate('/student/attendance')}
          />
          <StatCard
            title="GPA"
            value={animatedStats.gpa || stats.gpa || '0.00'}
            subtitle={`${stats.totalResults} subjects`}
            icon={GraduationCap}
            color="emerald"
            delay={0.1}
            trend={stats.gpa > 3.2 ? 8 : -2}
            onClick={() => navigate('/student/report-card')}
          />
          <StatCard
            title="Assignments"
            value={`${stats.submittedAssignments}/${stats.submittedAssignments + stats.pendingAssignments}`}
            subtitle={stats.pendingAssignments > 0 ? `${stats.pendingAssignments} pending` : 'All done 🎉'}
            icon={FileText}
            color="amber"
            delay={0.15}
            trend={stats.pendingAssignments === 0 ? 10 : -5}
            onClick={() => navigate('/student/assignments')}
          />
          <StatCard
            title="Fees"
            value={`${stats.paidFees}/${stats.totalFees}`}
            subtitle={stats.unpaidFees > 0 ? `${stats.unpaidFees} pending` : 'All paid ✅'}
            icon={Wallet}
            color="blue"
            delay={0.2}
            trend={stats.unpaidFees === 0 ? 10 : -5}
            onClick={() => navigate('/student/fees')}
          />
        </div>

        {/* ─── Charts Row ────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Enhanced Attendance Chart - 2 columns */}
          <div className="lg:col-span-2 animate-section bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="text-base font-semibold text-gray-800">Attendance Overview</h3>
                <p className="text-xs text-gray-400">Monthly attendance breakdown</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {stats.totalDays} days
                </span>
              </div>
            </div>
            <EnhancedAttendanceChart 
              data={stats.monthlyData || []}
              totalDays={stats.totalDays || 0}
              presentDays={stats.presentDays || 0}
              absentDays={stats.absentDays || 0}
              lateDays={stats.lateDays || 0}
            />
          </div>

          {/* Quick Overview - 1 column */}
          <div className="animate-section bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-700">Quick Overview</p>
              <span className="text-xs text-gray-400">Current status</span>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <span className="text-sm text-gray-600">Books Issued</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{stats.issuedBooks}</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-rose-50 rounded-lg text-rose-600">
                    <Clock className="h-4 w-4" />
                  </div>
                  <span className="text-sm text-gray-600">Overdue Books</span>
                </div>
                <span className={`text-sm font-semibold ${stats.overdueBooks > 0 ? 'text-rose-600' : 'text-gray-900'}`}>
                  {stats.overdueBooks}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
                    <CalendarDays className="h-4 w-4" />
                  </div>
                  <span className="text-sm text-gray-600">Events Attended</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{stats.eventsAttended}</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                    <CreditCard className="h-4 w-4" />
                  </div>
                  <span className="text-sm text-gray-600">Fee Balance</span>
                </div>
                <span className={`text-sm font-semibold ${stats.unpaidFees > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                  PKR {(stats.totalFeeAmount - stats.paidFeeAmount).toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-indigo-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                    <Bell className="h-4 w-4" />
                  </div>
                  <span className="text-sm text-gray-600">Unread</span>
                </div>
                <span className="text-sm font-semibold text-indigo-700">
                  {stats.unreadNotifications}
                </span>
              </div>

              {parentName && (
                <div className="flex items-center justify-between p-3 bg-indigo-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                      <Users className="h-4 w-4" />
                    </div>
                    <span className="text-sm text-gray-600">Parent</span>
                  </div>
                  <span className="text-sm font-medium text-indigo-700 truncate max-w-[120px]">
                    {parentName}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ─── Grade Chart & Recent Activity ────────────────────────── */}
        <div className="animate-section grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <GradeChart subjects={stats.subjects || []} />
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-700">Recent Activity</p>
                <p className="text-xs text-gray-400">Latest updates</p>
              </div>
              {recentItems.length > 0 && (
                <span className="text-xs text-gray-400">{recentItems.length} items</span>
              )}
            </div>
            <div className="space-y-3">
              {recentItems.length > 0 ? (
                recentItems.map((item, index) => (
                  <RecentActivityItem key={index} item={item} index={index} />
                ))
              ) : (
                <EmptyState icon={Bell} title="No recent activity" />
              )}
            </div>
          </div>
        </div>

        {/* ─── Quick Actions ────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <Zap className="h-5 w-5" />
            </div>
            <p className="text-sm font-medium text-gray-700">Quick Actions</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {quickActions.map((action, index) => (
              <QuickAction
                key={index}
                icon={action.icon}
                label={action.label}
                color={action.color}
                onClick={() => navigate(action.path)}
              />
            ))}
          </div>
        </motion.div>

        {/* ─── Footer ────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-xs text-gray-400 py-4 border-t border-gray-200"
        >
          <p>© 2024 Smart School Management System • Student Dashboard</p>
        </motion.div>
      </div>
    </div>
  );
}