/**
 * Admin dashboard figures, calculated from the school's own records.
 */
import { listAccounts, listPendingAccounts, listProfiles, listResults } from "@/api/people.api";
import { useAsyncData } from "@/hooks/admin/useAsyncData";

const sum = (items, key) => items.reduce((total, item) => total + Number(item[key] || 0), 0);

/** Fees collected in each of the last six months. */
const monthlyCollection = (payments) =>
  Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    return {
      month: date.toLocaleString("en", { month: "short" }),
      collected: sum(payments.filter((payment) => payment.payment_date?.startsWith(key)), "amount_paid"),
    };
  });

/** Share of students present on each of the last five recorded days. */
const attendanceTrend = (records) =>
  [...new Set(records.map((record) => record.date))]
    .sort()
    .slice(-5)
    .map((date) => {
      const day = records.filter((record) => record.date === date);
      const present = day.filter((record) => ["present", "late"].includes(record.status)).length;
      return {
        day: new Date(`${date}T00:00:00`).toLocaleString("en", { weekday: "short" }),
        percentage: Math.round((present / day.length) * 100),
      };
    });

const loadDashboard = async () => {
  const requests = [
    listProfiles("student"),
    listProfiles("teacher"),
    listProfiles("parent"),
    listAccounts(),
    listPendingAccounts(),
    listResults("/finance/payments/"),
    listResults("/finance/fees/"),
    listResults("/attendance/attendance/"),
    listResults("/communication/notifications/"),
    listResults("/events/events/"),
  ];
  const settled = await Promise.allSettled(requests);
  if (settled.every((result) => result.status === "rejected")) throw settled[0].reason;
  const [students, teachers, parents, accounts, pending, payments, fees, attendance, notifications, events] =
    settled.map((result) => (result.status === "fulfilled" ? result.value : []));

  const collection = monthlyCollection(payments);
  const trend = attendanceTrend(attendance);
  const today = new Date().toLocaleDateString("en-CA");

  return {
    stats: {
      total_students: students.length,
      total_teachers: teachers.length,
      total_parents: parents.length,
      total_users: accounts.length,
      monthly_revenue: collection.at(-1).collected,
      total_billed: sum(fees, "amount"),
      total_collected: sum(payments, "amount_paid"),
      pending_approvals: pending.length,
      avg_attendance: trend.at(-1)?.percentage || 0,
      fee_collection_chart: collection,
      attendance_trend: trend,
    },
    pendingApprovals: pending,
    recentNotifications: notifications.slice(-5).reverse(),
    upcomingEvents: events
      .filter((event) => event.event_date >= today)
      .sort((a, b) => a.event_date.localeCompare(b.event_date))
      .map((event) => ({ ...event, event_name: event.name, venue: event.location })),
    failed: settled.some((result) => result.status === "rejected"),
  };
};

const EMPTY = { stats: null, pendingApprovals: [], recentNotifications: [], upcomingEvents: [] };

export const useDashboardData = () => {
  const { data, loading, error, reload } = useAsyncData(loadDashboard, EMPTY);
  return { ...data, loading, error, refetch: reload };
};

export default useDashboardData;
