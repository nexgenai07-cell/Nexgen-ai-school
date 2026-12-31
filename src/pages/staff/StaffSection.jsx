/**
 * One area of the staff portal, with a tab for each of its record types.
 */
import { useMemo } from "react";
import PageHeader from "@/components/layouts/PageHeader";
import ResourcePage from "@/components/admin/common/ResourcePage";
import SectionTabs from "@/components/admin/common/SectionTabs";
import { STAFF_SECTIONS } from "@/config/staffResources";
import { useStaffProfile } from "@/hooks/useStaffProfile";

function StaffSection({ section }) {
  const { me, loading, error, reload } = useStaffProfile();
  const { title, build } = STAFF_SECTIONS[section];
  const { userId, staffId, employeeId, isHr } = me || {};

  // Configurations are memoised so that each table loads its records only once.
  const tabs = useMemo(
    () =>
      staffId
        ? build({ userId, staffId, employeeId, isHr }).map((resource) => ({
            label: resource.title,
            content: <ResourcePage {...resource} header={false} />,
          }))
        : [],
    [build, userId, staffId, employeeId, isHr]
  );

  return (
    <div className="space-y-4 p-3 sm:p-4 lg:p-6">
      <PageHeader title={title} />
      {loading && <p className="text-center text-sm text-gray-500">Loading...</p>}
      {error && (
        <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}{" "}
          <button type="button" onClick={reload} className="font-semibold underline">
            Try again
          </button>
        </div>
      )}
      {tabs.length > 0 && <SectionTabs key={section} sections={tabs} />}
    </div>
  );
}

export default StaffSection;
