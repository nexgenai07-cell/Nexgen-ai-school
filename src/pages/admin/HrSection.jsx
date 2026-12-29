/**
 * HR records together with the related setup and history records.
 */
import HR from "@/pages/admin/HR";
import ResourcePage from "@/components/admin/common/ResourcePage";
import SectionTabs from "@/components/admin/common/SectionTabs";
import { SALARY_HISTORY, LEAVE_HISTORY } from "@/config/financeResources";

const SECTIONS = [
  { label: "HR records", content: <HR /> },
  { label: "Salary history", content: <ResourcePage {...SALARY_HISTORY} /> },
  { label: "Leave history", content: <ResourcePage {...LEAVE_HISTORY} /> },
];

function HrSection() {
  return <SectionTabs sections={SECTIONS} />;
}

export default HrSection;
