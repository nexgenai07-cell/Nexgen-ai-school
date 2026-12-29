/**
 * Documents overview together with its record management screen.
 */
import Documents from "@/pages/admin/Documents";
import ResourcePage from "@/components/admin/common/ResourcePage";
import SectionTabs from "@/components/admin/common/SectionTabs";
import { DOCUMENT_RECORDS } from "@/config/facilityResources";

const SECTIONS = [
  { label: "Documents", content: <Documents /> },
  { label: DOCUMENT_RECORDS.title, content: <ResourcePage {...DOCUMENT_RECORDS} /> },
];

function DocumentsSection() {
  return <SectionTabs sections={SECTIONS} />;
}

export default DocumentsSection;
