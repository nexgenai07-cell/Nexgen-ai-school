/**
 * Security overview together with its record management screen.
 */
import Security from "@/pages/admin/Security";
import ResourcePage from "@/components/admin/common/ResourcePage";
import SectionTabs from "@/components/admin/common/SectionTabs";
import { ENTRY_EXIT } from "@/config/facilityResources";

const SECTIONS = [
  { label: "Overview", content: <Security /> },
  { label: ENTRY_EXIT.title, content: <ResourcePage {...ENTRY_EXIT} /> },
];

function SecuritySection() {
  return <SectionTabs sections={SECTIONS} />;
}

export default SecuritySection;
