import { EmptyState } from "@/components/shared/ListState";
import { CheckCircle, Calendar, Users, Clock, Edit, Trash2, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import Pagination from "@/components/admin/common/TablePagination";
import { formatDate, getStatus } from "./utils";

// --- Event Table Component ---------------------------------------------
const EventTable = ({ 
  data, currentPage, totalPages, totalItems, onPageChange, 
  onEdit, onDelete, onViewParticipants 
}) => {
  if (data.length === 0) {
    return (
      <EmptyState icon={Calendar} title="No events found" description="Create an event to get started" />
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-[0_1px_4px_rgba(0,0,0,0.06)] border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Event Details</th>
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Venue</th>
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Date & Time</th>
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Participants</th>
              <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((event) => {
              const status = getStatus(event.event_date);
              const statusColor = status.color || "bg-gray-50 text-gray-700 border-gray-200";
              
              return (
                <tr key={event.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                        <Calendar className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{event.name || event.event_name || "—"}</p>
                        <p className="text-xs text-gray-500">{event.event_type || "General"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-sm text-gray-600 truncate max-w-[120px]">{event.location || event.venue || "—"}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-gray-800">{formatDate(event.event_date)}</span>
                      <span className="text-xs text-gray-500">
                        {event.event_date ? new Date(event.event_date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : "—"}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge className={`text-xs flex items-center gap-1.5 px-2.5 py-1 ${statusColor}`}>
                      {status.label === "Upcoming" && <Clock className="w-3 h-3" />}
                      {status.label === "Scheduled" && <Calendar className="w-3 h-3" />}
                      {status.label === "Completed" && <CheckCircle className="w-3 h-3" />}
                      {status.label}
                    </Badge>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5 text-sm text-gray-600">
                      <Users className="w-3.5 h-3.5 text-gray-400" />
                      <span>{event.participant_count || event.participants?.length || 0}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => onViewParticipants(event)} className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors" title="View Participants">
                        <Users className="w-4 h-4" />
                      </button>
                      <button onClick={() => onEdit(event)} className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors" title="Edit Event">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => onDelete(event)} className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors" title="Delete Event">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        startIndex={(currentPage - 1) * 10}
        itemsShown={data.length}
        totalItems={totalItems}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default EventTable;
