/**
 * Dashboard of the staff portal with a summary of the areas staff manage.
 */
import { Link } from "react-router-dom";
import PageHeader from "@/components/layouts/PageHeader";
import { useAsyncData } from "@/hooks/admin/useAsyncData";
import { useStaffProfile } from "@/hooks/useStaffProfile";
import api from "@/lib/axiosInstance";

const CARDS = [
  { label: "Buses", url: "/transport/buses/", to: "/staff/transport" },
  { label: "Library books", url: "/library/books/", to: "/staff/library" },
  { label: "Canteen orders", url: "/canteen/order-items/", to: "/staff/canteen" },
  { label: "Visitor entries", url: "/security/visitors/", to: "/staff/security" },
  { label: "Events", url: "/events/events/", to: "/staff/events" },
  { label: "Leave requests", url: "/hr/leaves/", to: "/staff/hr" },
  { label: "Messages", url: "/communication/messages/", to: "/staff/messages" },
  { label: "Notifications", url: "/communication/notifications/", to: "/staff/notifications" },
];

/** Only the record count is needed, so a single row is requested. */
const loadCounts = async () => {
  const results = await Promise.allSettled(
    CARDS.map(({ url }) => api.get(url, { params: { page_size: 1 } }))
  );
  return results.map((result) => (result.status === "fulfilled" ? result.value.data.count : "-"));
};

function StaffHome() {
  const { profile, me } = useStaffProfile();
  const { data: counts, loading } = useAsyncData(loadCounts, []);

  return (
    <div className="space-y-4 p-3 sm:p-4 lg:p-6">
      <PageHeader
        title={`Welcome${profile?.user_name ? `, ${profile.user_name}` : ""}`}
        subtitle={[me?.isHr ? "HR Staff" : "Staff", profile?.designation].filter(Boolean).join(" - ")}
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {CARDS.map((card, index) => (
          <Link
            key={card.label}
            to={card.to}
            className="min-w-0 rounded-2xl border border-gray-200 border-t-4 border-t-blue-500 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
          >
            <p className="truncate text-sm font-medium text-gray-500">{card.label}</p>
            <p className="mt-2 text-2xl font-bold text-gray-800 sm:text-3xl">{loading ? "..." : counts[index]}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default StaffHome;
