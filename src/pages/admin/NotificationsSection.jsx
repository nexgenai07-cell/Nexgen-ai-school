/**
 * Notification management together with the delivery log.
 */
import NotificationManagement from "@/pages/admin/NotificationManagement";
import ResourcePage from "@/components/admin/common/ResourcePage";
import SectionTabs from "@/components/admin/common/SectionTabs";
import { DELIVERY_LOG } from "@/config/analyticsResources";

const SECTIONS = [
  { label: "Notifications", content: <NotificationManagement /> },
  { label: DELIVERY_LOG.title, content: <ResourcePage {...DELIVERY_LOG} /> },
];

function NotificationsSection() {
  return <SectionTabs sections={SECTIONS} />;
}

export default NotificationsSection;
