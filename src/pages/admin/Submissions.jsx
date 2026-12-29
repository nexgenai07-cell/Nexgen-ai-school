/**
 * Submissions management.
 */
import ResourcePage from "@/components/admin/common/ResourcePage";
import { SUBMISSIONS } from "@/config/academicResources";

function Submissions() {
  return <ResourcePage {...SUBMISSIONS} />;
}

export default Submissions;
