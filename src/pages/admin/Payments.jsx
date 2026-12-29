/**
 * Payments management.
 */
import ResourcePage from "@/components/admin/common/ResourcePage";
import { PAYMENTS } from "@/config/financeResources";

function Payments() {
  return <ResourcePage {...PAYMENTS} />;
}

export default Payments;
