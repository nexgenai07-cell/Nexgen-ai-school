/**
 * Fees together with the related setup and history records.
 */
import FeeManagement from "@/pages/admin/FeeManagement";
import ResourcePage from "@/components/admin/common/ResourcePage";
import SectionTabs from "@/components/admin/common/SectionTabs";
import { FEE_STRUCTURES, FEE_HISTORY } from "@/config/financeResources";

const SECTIONS = [
  { label: "Fees", content: <FeeManagement /> },
  { label: "Fee structures", content: <ResourcePage {...FEE_STRUCTURES} /> },
  { label: "Fee history", content: <ResourcePage {...FEE_HISTORY} /> },
];

function FeesSection() {
  return <SectionTabs sections={SECTIONS} />;
}

export default FeesSection;
