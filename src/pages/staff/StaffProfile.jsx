/**
 * The signed in staff member's own profile. Changes are made by the school office.
 */
import PageHeader from "@/components/layouts/PageHeader";
import { useStaffProfile } from "@/hooks/useStaffProfile";

const FIELDS = [
  ["Name", "user_name"],
  ["Designation", "designation"],
  ["Department", "department"],
  ["Phone", "phone"],
  ["Joined", "join_date"],
  ["Status", "status"],
];

function StaffProfile() {
  const { profile, loading, error } = useStaffProfile();

  return (
    <div className="space-y-4 p-3 sm:p-4 lg:p-6">
      <PageHeader title="My Profile" />
      {loading && <p className="text-center text-sm text-gray-500">Loading...</p>}
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {profile && (
        <dl className="grid grid-cols-1 gap-4 rounded-2xl border border-gray-200 bg-white p-4 sm:grid-cols-2 sm:p-6">
          {FIELDS.map(([label, key]) => (
            <div key={key} className="min-w-0">
              <dt className="text-xs text-gray-400">{label}</dt>
              <dd className="break-words text-sm font-medium text-gray-800">{profile[key] || "-"}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export default StaffProfile;
