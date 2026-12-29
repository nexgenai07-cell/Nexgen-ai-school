/**
 * Canteen menu and order management.
 */
import ResourcePage from "@/components/admin/common/ResourcePage";
import SectionTabs from "@/components/admin/common/SectionTabs";
import { CATEGORIES, MENU_ITEMS, ORDERS } from "@/config/facilityResources";

const SECTIONS = [ORDERS, MENU_ITEMS, CATEGORIES].map((config) => ({
  label: config.title,
  content: <ResourcePage {...config} />,
}));

function Canteen() {
  return <SectionTabs sections={SECTIONS} />;
}

export default Canteen;
