/**
 * Attendance management.
 */
import ResourcePage from "@/components/admin/common/ResourcePage";
import { ATTENDANCE } from "@/config/academicResources";

function Attendance() {
  return <ResourcePage {...ATTENDANCE} />;
}

export default Attendance;
