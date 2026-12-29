/**
 * Status badge view.
 */

import { AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { STATUS_STYLES, STATUS_ICONS, STATUS_LABELS } from "./constants";

/**
 * Renders the status badge component.
 */
const StatusBadge = ({ status }) => {
  if (!status) return <Badge className="bg-gray-100 text-gray-700 text-xs">—</Badge>;
  return (
    <Badge className={`${STATUS_STYLES[status] || "bg-gray-100 text-gray-700"} text-xs flex items-center gap-1.5 px-2.5 py-1`}>
      {STATUS_ICONS[status] || <AlertCircle className="w-3.5 h-3.5" />}
      {STATUS_LABELS[status] || status}
    </Badge>
  );
};

export default StatusBadge;
