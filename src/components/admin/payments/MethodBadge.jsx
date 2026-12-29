/**
 * Method badge view.
 */

import { Badge } from "@/components/ui/Badge";
import { PAYMENT_METHOD_ICONS, PAYMENT_METHOD_LABELS } from "./constants";

/**
 * Renders the method badge component.
 */
const MethodBadge = ({ method }) => {
  if (!method) return <Badge className="bg-gray-100 text-gray-700 text-xs">—</Badge>;
  return (
    <Badge className="bg-blue-50 text-blue-700 border-blue-200 text-xs flex items-center gap-1.5 px-2.5 py-1">
      {PAYMENT_METHOD_ICONS[method] || PAYMENT_METHOD_ICONS.cash}
      {PAYMENT_METHOD_LABELS[method] || method}
    </Badge>
  );
};

export default MethodBadge;
