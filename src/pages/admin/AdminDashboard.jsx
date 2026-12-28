// src/modules/admin/pages/AdminDashboard.jsx
import { styleRef } from "@/utils/styleRef";
import { EmptyState } from "@/components/shared/ListState";
import { useRef, useMemo, useState, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useInView } from "framer-motion";
import gsap from "gsap";
import {
  TrendingUp,
  TrendingDown,
  ClockAlert,
  CalendarDays,
  MessageSquareWarning,
  UserCheck,
  ShieldAlert,
  Bell,
  Wallet,
  ChevronRight,
  BarChart3,
  ClipboardList,
  Settings2,
  ScrollText,
  RefreshCw,
  Clock,
} from "lucide-react";

// --- Custom hook ------------------------------------------------------
import { useDashboardData } from "@/hooks/data/useDashboardData";

// --- Frontend-only constants -------------------------------------------
const REVENUE_TARGET = 25000;

const ROLE_COLORS = {
  Students: "#3b82f6",
  Teachers: "#8b5cf6",
  Parents: "#f59e0b",
  Pending: "#ef4444"
};

const NOTIF_META = {
  behavior: { icon: <ShieldAlert size={15} />, color: "#ef4444" },
  complaint: { icon: <MessageSquareWarning size={15} />, color: "#f59e0b" },
  approval: { icon: <UserCheck size={15} />, color: "#8b5cf6" },
  fee: { icon: <Wallet size={15} />, color: "#3b82f6" }
};

// --- Helpers ------------------------------------------------------------
const formatCurrency = (n) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0
  }).format(n);

const formatEventDate = (iso) => {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  } catch {
    return "—";
  }
};

const daysUntil = (iso) => {
  try {
    return Math.ceil((new Date(iso) - new Date()) / (1000 * 60 * 60 * 24));
  } catch {
    return 0;
  }
};

const getInitials = (name) => {
  if (!name) return "U";
  return name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase() || "U";
};

// --- Chart Components --------------------------------------------------
function FeeBarChart({ data }) {
  const maxCollected = useMemo(() => {
    return Math.max(...data.map(d => d.collected), 1);
  }, [data]);
  
  const wrapRef = useRef(null);
  const barRefs = useRef([]);
  barRefs.current = [];
  const addBarRef = (el) => el && barRefs.current.push(el);

  useEffect(() => {
    if (barRefs.current.length === 0 || !wrapRef.current) return;
    gsap.fromTo(
      barRefs.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15,
        transformOrigin: "bottom"
      }
    );
  }, [data]);

  return (
    <div ref={wrapRef} className="flex items-end gap-2 [height:160px] [padding:0_4px]">
      {data.map((d, i) => {
        const height = (d.collected / maxCollected) * 100;
        const isLast = i === data.length - 1;
        return (
          <div key={d.month} className="flex-1 flex flex-col items-center gap-1 relative">
            <div className="absolute [bottom:100%] mb-2 [left:50%] [transform:translateX(-50%)] bg-[#1f2937] [color:white] text-[10px] [padding:4px_8px] [border-radius:8px] [opacity:0] [transition:opacity_0.2s] [white-space:nowrap] [z-index:10] [pointer-events:none]">
              {formatCurrency(d.collected)}
            </div>
            <div className="w-full [height:140px] flex items-end">
              <div
                
                className={`w-full [border-radius:4px_4px_0_0] ${isLast ? "bg-[#3b82f6]" : "bg-[#93c5fd]"} [transition:background_0.3s] ${isLast ? "[box-shadow:0_4px_6px_-1px_rgba(59,_130,_246,_0.3)]" : "[box-shadow:none]"}`} ref={(element) => {
styleRef({ height: `${Math.max(height, 2)}%` })(element);
const forwarded = addBarRef;
if (typeof forwarded === "function") forwarded(element);
else if (forwarded) forwarded.current = element;
}}
              />
            </div>
            <span className={`text-[10px] font-semibold ${isLast ? "text-[#2563eb]" : "text-[#6b7280]"}`}>
              {d.month}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function AttendanceSparkline({ data }) {
  const width = 280, height = 60, padX = 8;
  const step = (width - padX * 2) / (data.length - 1);
  const points = data.map((d, i) => ({
    x: padX + i * step,
    y: height - (d.percentage / 100) * height
  }));
  const polyline = points.map((p) => `${p.x},${p.y}`).join(" ");

  const wrapRef = useRef(null);

  useEffect(() => {
    if (!wrapRef.current) return;
    gsap.fromTo(
      wrapRef.current.querySelector('polyline'),
      { strokeDasharray: '1000', strokeDashoffset: 1000 },
      { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }
    );
  }, [data]);

  return (
    <svg ref={wrapRef} viewBox={`0 0 ${width} ${height}`} className="w-full [height:60px]">
      <defs>
        <linearGradient id="areaGrad2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon 
        points={`${points[0].x},${height} ${points.map(p => `${p.x},${p.y}`).join(' ')} ${points[points.length - 1].x},${height}`} 
        fill="url(#areaGrad2)" 
      />
      <polyline 
        points={polyline} 
        fill="none" 
        stroke="#8b5cf6" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeDasharray="1000"
        strokeDashoffset="1000"
      />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill="white" stroke="#8b5cf6" strokeWidth="2" />
      ))}
    </svg>
  );
}

function DonutChart({ data }) {
  const total = data.reduce((a, b) => a + b.count, 0) || 1;
  let offset = 0;
  const r = 14;
  const circ = 2 * Math.PI * r;

  return (
    <svg viewBox="0 0 36 36" className="[width:100px] [height:100px] [transform:rotate(-90deg)]">
      <circle cx="18" cy="18" r={r} fill="none" stroke="#f1f5f9" strokeWidth="5" />
      {data.map((d, i) => {
        const pct = d.count / total;
        const dash = pct * circ;
        const color = ROLE_COLORS[d.role] ?? "#94a3b8";
        const el = (
          <circle
            key={i}
            cx="18" cy="18" 
            r={r} 
            fill="none"
            stroke={color} 
            strokeWidth="5"
            strokeDasharray={`${dash} ${circ - dash}`}
            strokeDashoffset={-offset}
            className="[transition:stroke-dasharray_1s_ease]"
          />
        );
        offset += dash;
        return el;
      })}
    </svg>
  );
}

// --- Skeleton & Error -------------------------------------------------
function DashboardSkeleton() {
  return (
    <div className="p-6 flex flex-col gap-6 [min-height:100vh] bg-[#f8f9fa]">
      <div className="[height:32px] [width:256px] [border-radius:8px] bg-[#e5e7eb]" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="[height:112px] [border-radius:12px] bg-[#e5e7eb]" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="[height:256px] [border-radius:12px] bg-[#e5e7eb]" />
        <div className="[height:256px] [border-radius:12px] bg-[#e5e7eb]" />
      </div>
    </div>
  );
}

function DashboardError({ message, onRetry }) {
  return (
    <div className="[min-height:100vh] flex items-center justify-center bg-[#f8f9fa] p-6">
      <div className="[background:white] [border-radius:12px] p-8 [box-shadow:0_1px_4px_rgba(0,0,0,0.06)] [border:1px_solid_#e5e7eb] [max-width:448px] w-full text-center">
        <div className="[width:56px] [height:56px] [margin:0_auto] [border-radius:9999px] bg-[#fef2f2] text-[#ef4444] flex items-center justify-center mb-4">
          <ShieldAlert size={24} />
        </div>
        <h3 className="text-[18px] font-semibold text-[#1f2937] mb-1">
          Couldn't load dashboard
        </h3>
        <p className="text-[14px] text-[#6b7280] mb-5">{message}</p>
        <button 
          onClick={onRetry}
          className="[padding:8px_24px] bg-[#2563eb] [color:white] [border:none] [border-radius:8px] cursor-pointer text-[14px] font-medium"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}

// --- MAIN DASHBOARD -----------------------------------------------------
export default function AdminDashboard() {
  const navigate = useNavigate();
  const { loading, error, stats, pendingApprovals, recentNotifications, upcomingEvents } = useDashboardData();
  const [isExporting, setIsExporting] = useState(false);
  const [toast, setToast] = useState(null);

  // Define ALL refs at the top level
  const attendanceCardRef = useRef(null);
  const donutCardRef = useRef(null);
  
  const showToast = useCallback((message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const revenuePercent = useMemo(
    () => stats ? Math.round((stats.monthly_revenue / REVENUE_TARGET) * 100) : 0,
    [stats]
  );

  const userDistributionWithMeta = useMemo(() => {
    if (!stats) return [];
    const dist = [
      { role: 'Students', count: stats.total_students || 0 },
      { role: 'Teachers', count: stats.total_teachers || 0 },
      { role: 'Parents', count: stats.total_parents || 0 },
    ];
    const total = dist.reduce((a, b) => a + b.count, 0) || 1;
    return dist.map((d) => ({
      ...d,
      color: ROLE_COLORS[d.role] ?? '#94a3b8',
      percentage: Math.round((d.count / total) * 100)
    }));
  }, [stats]);

  const unreadCount = useMemo(
    () => recentNotifications?.filter((n) => !n.is_read).length || 0,
    [recentNotifications]
  );

  const totalUsers = useMemo(
    () => userDistributionWithMeta.reduce((a, b) => a + b.count, 0),
    [userDistributionWithMeta]
  );

  const attendanceInView = useInView(attendanceCardRef, { once: true, amount: 0.1 });
  const [animatedAttendance, setAnimatedAttendance] = useState(0);

  // Fix: Proper GSAP animation without using `this.targets`
  useEffect(() => {
    if (attendanceInView && stats?.avg_attendance) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: stats.avg_attendance,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: function() {
          setAnimatedAttendance(Math.round(obj.val));
        }
      });
    }
  }, [attendanceInView, stats?.avg_attendance]);

  const [animatedTotalUsers, setAnimatedTotalUsers] = useState(0);

  // Fix: Proper GSAP animation without using `this.targets`
  useEffect(() => {
    const obj = { val: 0 };
    gsap.to(obj, {
      val: totalUsers,
      duration: 1.5,
      ease: "power2.out",
      onUpdate: function() {
        setAnimatedTotalUsers(Math.round(obj.val));
      }
    });
  }, [totalUsers]);

  const handleExportSummary = useCallback(async () => {
    if (!stats) return;
    setIsExporting(true);
    try {
      const summary = {
        date: new Date().toISOString(),
        totalStudents: stats.total_students || 0,
        totalTeachers: stats.total_teachers || 0,
        totalParents: stats.total_parents || 0,
        monthlyRevenue: stats.monthly_revenue || 0,
        averageAttendance: stats.avg_attendance || 0,
        openComplaints: stats.open_complaints || 0,
        pendingApprovals: pendingApprovals?.length || 0,
        revenueTarget: REVENUE_TARGET,
        revenuePercentage: revenuePercent
      };

      const headers = ["Metric", "Value"];
      const rows = Object.entries(summary).map(([key, value]) => [
        key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
        value
      ]);
      
      const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `dashboard-summary-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      
      showToast("Export completed successfully", "success");
    } catch (error) {
      console.error("Export failed:", error);
      showToast("Export failed. Please try again.", "error");
    } finally {
      setIsExporting(false);
    }
  }, [stats, pendingApprovals, revenuePercent]);

  const handleManageEvents = useCallback(() => navigate("/admin/events"), [navigate]);
  const handleViewAllNotifications = useCallback(() => navigate("/admin/notifications"), [navigate]);
  const handleReviewApprovals = useCallback(() => navigate("/admin/user-approvals"), [navigate]);
  const handleReviewComplaints = useCallback(() => navigate("/admin/complaints"), [navigate]);
  const handleManageTimetable = useCallback(() => navigate("/admin/timetable"), [navigate]);
  const handleManageStructure = useCallback(() => navigate("/admin/academics"), [navigate]);
  const handleUserApprovals = useCallback(() => navigate("/admin/users"), [navigate]);

  // Styles
  const styles = {
    container: {
      display: 'block',
      minHeight: '100vh',
      width: '100%',
      maxWidth: '100%',
      padding: '24px',
      background: '#ffffff',
      position: 'relative',
      overflow: 'visible'
    },
    grid4: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '16px'
    },
    grid3: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr',
      gap: '16px'
    },
    grid12: {
      display: 'grid',
      gridTemplateColumns: '5fr 7fr',
      gap: '16px'
    },
    grid2: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px'
    },
    card: {
      background: '#ffffff',
      borderRadius: '12px',
      padding: '24px',
      border: '1px solid #e5e7eb',
      boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
    },
    cardBorderTop: (color) => ({
      background: '#ffffff',
      borderRadius: '12px',
      padding: '24px',
      border: '1px solid #e5e7eb',
      borderTop: `4px solid ${color}`,
      boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
    }),
    cardTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#1f2937'
    },
    cardSubtitle: {
      fontSize: '12px',
      color: '#6b7280',
      marginTop: '4px'
    },
    flexBetween: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  };

  if (loading || !stats) return <DashboardSkeleton />;
  if (error) return <DashboardError message={error} onRetry={() => window.location.reload()} />;

  // Force visibility with inline styles on the container
  return (
    <div 
      className="block [min-height:100vh] w-full [max-width:100%] p-6 bg-[#ffffff] relative [overflow:visible]"
    >
      {/* Page Header */}
      <div className="mb-6 flex justify-between items-center flex-wrap gap-3">
        <div>
          <h1 className="text-[24px] font-bold text-[#0f172a] [margin:0]">
            School Insights Dashboard
          </h1>
          <p className="text-[14px] text-[#64748b] [margin:4px_0_0_0]">
            Welcome back, Admin. Here's what's happening today.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {unreadCount > 0 && (
            <div className="flex items-center gap-1 [padding:6px_12px] bg-[#fef2f2] text-[#dc2626] [border-radius:8px] text-[12px] font-semibold [border:1px_solid_#fecaca]">
              <span className="relative flex [height:8px] [width:8px]">
                <span className="absolute inline-flex h-full w-full [border-radius:50%] bg-[#ef4444] [opacity:0.75]" />
                <span className="relative inline-flex [border-radius:50%] [height:6px] [width:6px] bg-[#ef4444]" />
              </span>
              <Bell size={14} />
              <span>{unreadCount} unread alerts</span>
            </div>
          )}
          <button 
            onClick={handleExportSummary}
            disabled={isExporting}
            className={`[padding:8px_16px] bg-[#2563eb] [color:white] [border:none] [border-radius:8px] ${isExporting ? "cursor-not-allowed" : "cursor-pointer"} text-[14px] font-medium flex items-center gap-2 ${isExporting ? "[opacity:0.6]" : "[opacity:1]"}`}
          >
            <RefreshCw size={14} className={`${isExporting ? "[animation:spin_1s_linear_infinite]" : "[animation:none]"}`} />
            {isExporting ? 'Exporting...' : 'Export Summary'}
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="mb-5">
        <div className="grid grid-cols-1 gap-4 *:min-w-0 sm:grid-cols-2 xl:grid-cols-4">
          <div className="[border-radius:12px] overflow-hidden [border-top:4px_solid_#2563eb] [background:white] p-4 [box-shadow:0_1px_4px_rgba(0,0,0,0.06)]">
            <p className="text-[12px] font-medium text-[#6b7280] [margin:0_0_4px_0]">Total Students</p>
            <p className="text-[28px] font-bold text-[#1f2937] [margin:0_0_4px_0]">{stats.total_students?.toLocaleString() || "0"}</p>
            <p className="text-[12px] text-[#16a34a] [margin:0] flex items-center gap-1">
              <TrendingUp size={12} /> Enrolled this year
            </p>
          </div>
          <div className="[border-radius:12px] overflow-hidden [border-top:4px_solid_#8b5cf6] [background:white] p-4 [box-shadow:0_1px_4px_rgba(0,0,0,0.06)]">
            <p className="text-[12px] font-medium text-[#6b7280] [margin:0_0_4px_0]">Total Teachers</p>
            <p className="text-[28px] font-bold text-[#1f2937] [margin:0_0_4px_0]">{stats.total_teachers?.toLocaleString() || "0"}</p>
            <p className="text-[12px] text-[#16a34a] [margin:0] flex items-center gap-1">
              <TrendingUp size={12} /> Active staff
            </p>
          </div>
          <div className="[border-radius:12px] overflow-hidden [border-top:4px_solid_#f59e0b] [background:white] p-4 [box-shadow:0_1px_4px_rgba(0,0,0,0.06)]">
            <p className="text-[12px] font-medium text-[#6b7280] [margin:0_0_4px_0]">Monthly Revenue</p>
            <p className="text-[28px] font-bold text-[#1f2937] [margin:0_0_4px_0]">PKR {((stats.monthly_revenue || 0) / 1000).toFixed(0)}k</p>
            <p className={`text-[12px] ${revenuePercent >= 80 ? "text-[#16a34a]" : "text-[#f59e0b]"} [margin:0] flex items-center gap-1`}>
              {revenuePercent >= 80 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {revenuePercent}% of target
            </p>
          </div>
          <div className="[border-radius:12px] overflow-hidden [border-top:4px_solid_#2563eb] [background:white] p-4 [box-shadow:0_1px_4px_rgba(0,0,0,0.06)]">
            <p className="text-[12px] font-medium text-[#6b7280] [margin:0_0_4px_0]">Open Complaints</p>
            <p className="text-[28px] font-bold text-[#1f2937] [margin:0_0_4px_0]">{stats.open_complaints || 0}</p>
            <p className="text-[12px] text-[#dc2626] [margin:0] flex items-center gap-1">
              <ClockAlert size={12} /> Needs attention
            </p>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="mb-5">
        <div className="grid grid-cols-1 gap-4 *:min-w-0 xl:grid-cols-[2fr_1fr]">
          <div ref={styleRef(styles.cardBorderTop('#2563eb'))}>
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-[14px] font-semibold text-[#1f2937]">Monthly Fee Collection</h3>
                <p className="text-[12px] text-[#6b7280] mt-1">Collected vs target • last 6 months</p>
              </div>
              <div className="flex gap-3 text-[12px]">
                <span className="flex items-center gap-1">
                  <span className="[width:12px] [height:12px] [border-radius:2px] bg-[#2563eb] inline-block" />
                  Collected
                </span>
                <span className="flex items-center gap-1 text-[#6b7280]">
                  <span className="[width:12px] [height:12px] [border-radius:2px] bg-[#93c5fd] inline-block" />
                  Target
                </span>
              </div>
            </div>
            <div className="mt-4">
              <FeeBarChart data={stats.fee_collection_chart || []} />
            </div>
          </div>

          <div  ref={(element) => {
styleRef({ ...styles.cardBorderTop('#8b5cf6'), display: 'flex', flexDirection: 'column', justifyContent: 'space-between' })(element);
const forwarded = attendanceCardRef;
if (typeof forwarded === "function") forwarded(element);
else if (forwarded) forwarded.current = element;
}}>
            <div>
              <h3 className="text-[14px] font-semibold text-[#1f2937]">Attendance This Week</h3>
              <p className="text-[12px] text-[#6b7280] mt-1">Daily average across all classes</p>
            </div>
            <div className="[margin:16px_0]">
              <AttendanceSparkline data={stats.attendance_trend || []} />
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[28px] font-bold text-[#7c3aed] [margin:0]">{animatedAttendance}%</p>
                <p className="text-[12px] text-[#6b7280] [margin:0]">Today's average</p>
              </div>
              <div className="flex gap-1">
                {(stats.attendance_trend || []).map((d) => (
                  <div key={d.day} className="text-center">
                    <div className="[width:6px] [border-radius:9999px] bg-[#c4b5fd] [margin:0_auto]" ref={styleRef({ height: `${(d.percentage / 100) * 24}px` })} />
                    <span className="text-[8px] text-[#6b7280]">{d.day?.[0] || "?"}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row */}
      <div className="mb-5">
        <div className="grid grid-cols-1 gap-4 *:min-w-0 xl:grid-cols-[5fr_7fr]">
          <div ref={styleRef({ ...styles.cardBorderTop('#2563eb'), display: 'flex', flexDirection: 'column' })}>
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-[14px] font-semibold text-[#1f2937]">Pending Approvals</h3>
                <p className="text-[12px] text-[#6b7280] mt-1">
                  {stats.pending_approvals || 0} request{stats.pending_approvals !== 1 ? "s" : ""} awaiting review
                </p>
              </div>
              <button
                onClick={handleReviewApprovals}
                className="text-[12px] text-[#2563eb] font-semibold [background:none] [border:none] cursor-pointer flex items-center gap-1"
              >
                Review All <ChevronRight size={12} />
              </button>
            </div>

            {!pendingApprovals || pendingApprovals.length === 0 ? (
              <EmptyState icon={UserCheck} title="All caught up!" description="No pending approval requests." />
            ) : (
              <div className="flex-1">
                <div className="flex flex-col gap-2">
                  {pendingApprovals.slice(0, 3).map((user) => {
                    const roleKey = user.role_name?.toLowerCase() || "student";
                    const colors = {
                      student: { bg: '#eff6ff', text: '#2563eb' },
                      teacher: { bg: '#f5f3ff', text: '#7c3aed' },
                      parent: { bg: '#fffbeb', text: '#d97706' }
                    };
                    const c = colors[roleKey] || colors.student;
                    return (
                      <div key={user.id} className="flex items-center justify-between p-3 [border-radius:12px] bg-[#f9fafb]">
                        <div className="flex items-center gap-3 flex-1 [min-width:0]">
                          <div className="[width:36px] [height:36px] [border-radius:9999px] flex items-center justify-center text-[12px] font-bold [flex-shrink:0]" ref={styleRef({ background: c.bg, color: c.text })}>
                            {getInitials(user.full_name)}
                          </div>
                          <div className="[min-width:0] flex-1">
                            <p className="text-[14px] font-medium text-[#1f2937] [margin:0] overflow-hidden [text-overflow:ellipsis] [white-space:nowrap]">
                              {user.full_name}
                            </p>
                            <p className="text-[12px] text-[#6b7280] [margin:0] overflow-hidden [text-overflow:ellipsis] [white-space:nowrap]">{user.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 [flex-shrink:0] ml-2">
                          <span className="text-[10px] font-medium [padding:2px_8px] [border-radius:4px]" ref={styleRef({ background: c.bg, color: c.text })}>
                            {user.role_name || "Unknown"}
                          </span>
                          <Clock size={13} color="#f59e0b" />
                        </div>
                      </div>
                    );
                  })}
                  {pendingApprovals.length > 3 && (
                    <p className="text-[12px] text-[#9ca3af] text-center mt-1">
                      +{pendingApprovals.length - 3} more pending
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <div  ref={(element) => {
styleRef(styles.cardBorderTop('#f59e0b'))(element);
const forwarded = donutCardRef;
if (typeof forwarded === "function") forwarded(element);
else if (forwarded) forwarded.current = element;
}}>
              <h3 className="text-[14px] font-semibold text-[#1f2937] mb-4">User Distribution</h3>
              <div className="flex items-center gap-8">
                <div className="relative [flex-shrink:0]">
                  <DonutChart data={userDistributionWithMeta} />
                  <div className="absolute [inset:0] flex flex-col items-center justify-center">
                    <span className="text-[18px] font-bold text-[#1f2937]">
                      {animatedTotalUsers.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-[#6b7280]">Total</span>
                  </div>
                </div>
                <div className="grid w-full flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                  {userDistributionWithMeta.map((d) => (
                    <div key={d.role} className="flex items-center gap-2 p-3 bg-[#f9fafb] [border-radius:12px]">
                      <span className="[width:10px] [height:10px] [border-radius:9999px] [flex-shrink:0]" ref={styleRef({ background: d.color })} />
                      <div className="[min-width:0]">
                        <p className="text-[12px] font-semibold text-[#1f2937] [margin:0]">{d.role}</p>
                        <p className="text-[10px] text-[#6b7280] [margin:0]">
                          {d.count.toLocaleString()} ({d.percentage}%)
                        </p>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 p-3 bg-[#eff6ff] [border-radius:12px] [border:1px_solid_#bfdbfe]">
                    <span className="[width:10px] [height:10px] [border-radius:9999px] [flex-shrink:0] bg-[#2563eb]" />
                    <div>
                      <p className="text-[12px] font-semibold text-[#1f2937] [margin:0]">Total</p>
                      <p className="text-[10px] text-[#6b7280] [margin:0]">
                        {userDistributionWithMeta.reduce((a, b) => a + b.count, 0).toLocaleString()} (100%)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <button onClick={handleReviewComplaints} className="flex flex-col items-center justify-center p-4 [background:white] [border:1px_solid_#e5e7eb] [border-radius:12px] cursor-pointer [transition:all_0.2s]">
                <div className="p-3 bg-[#eff6ff] text-[#2563eb] [border-radius:12px] mb-2">
                  <ClipboardList size={18} />
                </div>
                <span className="text-[12px] font-semibold text-[#1f2937] text-center">Review Complaints</span>
              </button>
              <button onClick={handleManageTimetable} className="flex flex-col items-center justify-center p-4 [background:white] [border:1px_solid_#e5e7eb] [border-radius:12px] cursor-pointer [transition:all_0.2s]">
                <div className="p-3 bg-[#eff6ff] text-[#2563eb] [border-radius:12px] mb-2">
                  <BarChart3 size={18} />
                </div>
                <span className="text-[12px] font-semibold text-[#1f2937] text-center">Manage Timetable</span>
              </button>
              <button onClick={handleManageStructure} className="flex flex-col items-center justify-center p-4 [background:white] [border:1px_solid_#e5e7eb] [border-radius:12px] cursor-pointer [transition:all_0.2s]">
                <div className="p-3 bg-[#eff6ff] text-[#2563eb] [border-radius:12px] mb-2">
                  <Settings2 size={18} />
                </div>
                <span className="text-[12px] font-semibold text-[#1f2937] text-center">Manage Structure</span>
              </button>
              <button onClick={handleUserApprovals} className="flex flex-col items-center justify-center p-4 [background:white] [border:1px_solid_#e5e7eb] [border-radius:12px] cursor-pointer [transition:all_0.2s]">
                <div className="p-3 bg-[#eff6ff] text-[#2563eb] [border-radius:12px] mb-2">
                  <ScrollText size={18} />
                </div>
                <span className="text-[12px] font-semibold text-[#1f2937] text-center">User Approvals</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="mb-4">
        <div className="grid grid-cols-1 gap-4 *:min-w-0 lg:grid-cols-2">
          <div ref={styleRef(styles.cardBorderTop('#22c55e'))}>
            <div className="flex justify-between items-center">
              <h3 className="text-[14px] font-semibold text-[#1f2937]">Upcoming Events</h3>
              <button onClick={handleManageEvents} className="text-[12px] text-[#2563eb] font-semibold [background:none] [border:none] cursor-pointer flex items-center gap-1">
                Manage <ChevronRight size={12} />
              </button>
            </div>
            <div className="mt-4">
              <div className="flex flex-col gap-3">
                {!upcomingEvents || upcomingEvents.length === 0 ? (
                  <EmptyState title="No upcoming events." />
                ) : (
                  upcomingEvents.slice(0, 3).map((ev) => {
                    const days = daysUntil(ev.event_date);
                    return (
                      <div key={ev.id} className="flex items-center justify-between p-3.5 [border-radius:12px] bg-[#f9fafb]">
                        <div className="flex items-center gap-3 flex-1 [min-width:0]">
                          <div className="[width:36px] [height:36px] [border-radius:8px] bg-[#eff6ff] text-[#2563eb] flex items-center justify-center [flex-shrink:0]">
                            <CalendarDays size={17} />
                          </div>
                          <div className="[min-width:0] flex-1">
                            <p className="text-[14px] font-semibold text-[#1f2937] [margin:0] overflow-hidden [text-overflow:ellipsis] [white-space:nowrap]">{ev.event_name}</p>
                            <p className="text-[12px] text-[#6b7280] [margin:0] overflow-hidden [text-overflow:ellipsis] [white-space:nowrap]">{formatEventDate(ev.event_date)} • {ev.venue}</p>
                          </div>
                        </div>
                        <span className={`text-[10px] font-medium [padding:2px_8px] [border-radius:4px] ${days <= 3 ? "bg-[#fef2f2]" : `${days <= 7 ? "bg-[#fffbeb]" : "bg-[#f3f4f6]"}`} ${days <= 3 ? "text-[#dc2626]" : `${days <= 7 ? "text-[#d97706]" : "text-[#6b7280]"}`} [flex-shrink:0] ml-2`}>
                          {days <= 0 ? "Today" : `${days}d`}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          <div ref={styleRef(styles.cardBorderTop('#06b6d4'))}>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2 [min-width:0]">
                <h3 className="text-[14px] font-semibold text-[#1f2937]">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="text-[10px] font-bold [padding:2px_8px] bg-[#fef2f2] text-[#dc2626] [border-radius:9999px]">
                    {unreadCount}
                  </span>
                )}
              </div>
              <button onClick={handleViewAllNotifications} className="text-[12px] text-[#2563eb] font-semibold [background:none] [border:none] cursor-pointer flex items-center gap-1">
                View All <ChevronRight size={12} />
              </button>
            </div>
            <div className="mt-4">
              <div className="flex flex-col gap-2">
                {!recentNotifications || recentNotifications.length === 0 ? (
                  <EmptyState title="No notifications." />
                ) : (
                  recentNotifications.slice(0, 3).map((n) => {
                    const meta = NOTIF_META[n.type] ?? NOTIF_META.fee;
                    return (
                      <div key={n.id} className={`flex items-start gap-3 p-3 [border-radius:12px] ${n.is_read ? "bg-[#f9fafb]" : "bg-[#eff6ff]"} ${n.is_read ? "[border:none]" : "[border:1px_solid_#bfdbfe]"}`}>
                        <span className="mt-0.5 [flex-shrink:0]" ref={styleRef({ color: meta.color })}>{meta.icon}</span>
                        <div className="flex-1 [min-width:0]">
                          <p className={`text-[13px] [line-height:1.4] ${n.is_read ? "text-[#4b5563]" : "text-[#1f2937]"} ${n.is_read ? "font-normal" : "font-medium"} [margin:0]`}>
                            {n.message}
                          </p>
                          <p className="text-[10px] text-[#6b7280] mt-1">
                            {new Date(n.created_at).toLocaleDateString("en-US", {
                              month: "short", day: "numeric",
                              hour: "2-digit", minute: "2-digit"
                            })}
                          </p>
                        </div>
                        {!n.is_read && (
                          <span className="relative flex [height:8px] [width:8px] [flex-shrink:0] mt-1">
                            <span className="absolute inline-flex h-full w-full [border-radius:50%] bg-[#3b82f6] [opacity:0.75]" />
                            <span className="relative inline-flex [border-radius:50%] [height:6px] [width:6px] bg-[#3b82f6]" />
                          </span>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className={`fixed [bottom:24px] [right:24px] [z-index:50] ${toast.type === "success" ? "bg-[#059669]" : `${toast.type === "error" ? "bg-[#dc2626]" : "bg-[#2563eb]"}`} [color:white] text-[14px] [padding:12px_20px] [border-radius:12px] [box-shadow:0_10px_15px_-3px_rgba(0,0,0,0.1)] flex items-center gap-2 [max-width:448px]`}>
          {toast.type === "success" && <span className="text-[20px] [flex-shrink:0]">✅</span>}
          {toast.type === "error" && <span className="text-[20px] [flex-shrink:0]">❌</span>}
          <span className="[word-break:break-word]">{toast.message}</span>
        </div>
      )}

      
    </div>
  );
}