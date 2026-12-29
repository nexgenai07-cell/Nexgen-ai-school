/**
 * Assignments management.
 */
import ResourcePage from "@/components/admin/common/ResourcePage";
import { ASSIGNMENTS } from "@/config/academicResources";

function Assignments() {
  return <ResourcePage {...ASSIGNMENTS} />;
}

export default Assignments;
