/**
 * Analytics overview together with the analytics record screens.
 */
import Analytics from "@/pages/admin/Analytics";
import ResourcePage from "@/components/admin/common/ResourcePage";
import SectionTabs from "@/components/admin/common/SectionTabs";
import { ANALYTICS_RECORDS } from "@/config/analyticsResources";

const SECTIONS = [
  { label: "Overview", content: <Analytics /> },
  ...ANALYTICS_RECORDS.map((config) => ({ label: config.title, content: <ResourcePage {...config} /> })),
];

function AnalyticsSection() {
  return <SectionTabs sections={SECTIONS} />;
}

export default AnalyticsSection;
