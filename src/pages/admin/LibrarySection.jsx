/**
 * Library overview together with its record management screen.
 */
import Library from "@/pages/admin/Library";
import ResourcePage from "@/components/admin/common/ResourcePage";
import SectionTabs from "@/components/admin/common/SectionTabs";
import { ISSUE_HISTORY } from "@/config/facilityResources";

const SECTIONS = [
  { label: "Library", content: <Library /> },
  { label: ISSUE_HISTORY.title, content: <ResourcePage {...ISSUE_HISTORY} /> },
];

function LibrarySection() {
  return <SectionTabs sections={SECTIONS} />;
}

export default LibrarySection;
