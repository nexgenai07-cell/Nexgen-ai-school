/**
 * Activity logs tab view.
 */

import { EmptyState } from "@/components/shared/ListState";
import { useMemo } from "react";
import { Search, Clock, X, AlertCircle, FileText, User } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Pagination from "@/components/admin/common/TablePagination";
import { formatDateTime, getLevelBadge, getLevelIcon, getLevelLabel } from "./utils";

/**
 * Renders the activity logs tab component.
 */
const ActivityLogsTab = ({ 
  logs, loading, error, errorMessage,
  searchTerm, setSearchTerm,
  currentPage, setCurrentPage,
  filterLevel, setFilterLevel,
  filterAction, setFilterAction,
  totalPages, startIndex, pageItems, filteredLogs,
  clearFilters
}) => {
  const stats = useMemo(() => {
    const total = logs.length;
    const info = logs.filter(l => l.action === "info" || l.action === "success" || l.level === "info").length;
    const warning = logs.filter(l => l.action === "warning" || l.level === "warning").length;
    const error = logs.filter(l => l.action === "error" || l.level === "error" || l.status === "failed").length;
    return { total, info, warning, error };
  }, [logs]);

  return (
    <>
      {error && (
        <div className="text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-3 md:px-4 py-3 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 md:w-5 md:h-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="font-medium">Error loading activity logs</p>
            <p className="text-amber-600 break-words">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Stats*/}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <Card className="p-3 md:p-4 border-l-4 border-l-blue-500">
          <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Total</p>
          <p className="text-xl md:text-2xl font-bold text-gray-800">{stats.total}</p>
          <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">All activities</p>
        </Card>
        <Card className="p-3 md:p-4 border-l-4 border-l-emerald-500">
          <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Info</p>
          <p className="text-xl md:text-2xl font-bold text-emerald-600">{stats.info}</p>
          <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">Informational</p>
        </Card>
        <Card className="p-3 md:p-4 border-l-4 border-l-amber-500">
          <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Warning</p>
          <p className="text-xl md:text-2xl font-bold text-amber-600">{stats.warning}</p>
          <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">Warnings</p>
        </Card>
        <Card className="p-3 md:p-4 border-l-4 border-l-red-500">
          <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Error</p>
          <p className="text-xl md:text-2xl font-bold text-red-600">{stats.error}</p>
          <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">Errors</p>
        </Card>
      </div>

      <Card className="p-0 overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
        <div className="p-3 sm:p-4 md:p-6 border-b border-gray-100 bg-gray-50/60">
          <div className="flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 md:w-4 md:h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by user, action, or entity..."
                  value={searchTerm}
                  onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-9 md:pl-10 pr-4 py-2 md:py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-xs md:text-sm"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <select
                  value={filterLevel}
                  onChange={(e) => { setFilterLevel(e.target.value); setCurrentPage(1); }}
                  className="flex-1 sm:flex-none px-3 md:px-4 py-2 md:py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-xs md:text-sm min-w-[100px]"
                >
                  <option value="all">All Levels</option>
                  <option value="info">Info</option>
                  <option value="warning">Warning</option>
                  <option value="error">Error</option>
                  <option value="debug">Debug</option>
                </select>
                <select
                  value={filterAction}
                  onChange={(e) => { setFilterAction(e.target.value); setCurrentPage(1); }}
                  className="flex-1 sm:flex-none px-3 md:px-4 py-2 md:py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-xs md:text-sm min-w-[100px]"
                >
                  <option value="all">All Actions</option>
                  <option value="create">Create</option>
                  <option value="update">Update</option>
                  <option value="delete">Delete</option>
                  <option value="login">Login</option>
                  <option value="logout">Logout</option>
                </select>
                <button onClick={clearFilters} className="px-3 md:px-4 py-2 md:py-2.5 text-xs md:text-sm font-medium text-gray-500 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all flex items-center gap-1">
                  <X className="w-3 h-3 md:w-3.5 md:h-3.5" /> Clear
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex items-center justify-center h-48 md:h-64">
              <div className="animate-spin rounded-full h-8 w-8 md:h-10 md:w-10 border-4 border-blue-500 border-t-transparent"></div>
            </div>
          ) : pageItems.length === 0 ? (
            <EmptyState icon={FileText} title="No activity logs found" description="Activity logs will appear here as users interact with the system" />
          ) : (
            <>
              {/* Mobile Card View*/}
              <div className="block md:hidden">
                <div className="divide-y divide-gray-100">
                  {pageItems.map((log) => {
                    const level = log.level || (log.status === "success" ? "info" : log.status === "failed" ? "error" : "info");
                    return (
                      <div key={log.id} className="p-4 hover:bg-blue-50/30 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                                <User className="w-3.5 h-3.5 text-gray-600" />
                              </div>
                              <span className="font-medium text-gray-800 text-sm truncate">{log.user || "System"}</span>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 mt-1">
                              <Badge className="bg-gray-100 text-gray-700 border-gray-200 text-[10px]">{log.action || "—"}</Badge>
                              <Badge className={`${getLevelBadge(level)} text-[10px] flex items-center gap-1`}>
                                {getLevelIcon(level)}
                                {getLevelLabel(level)}
                              </Badge>
                            </div>
                            <p className="text-xs text-gray-500 mt-1 truncate">{log.entity_type || "—"}</p>
                            <div className="flex items-center gap-1 mt-1 text-[10px] text-gray-400">
                              <Clock className="w-3 h-3" />
                              {formatDateTime(log.created_at)}
                            </div>
                          </div>
                          <span className="text-[10px] font-mono text-gray-400 shrink-0 ml-2">{log.ip_address || "—"}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Desktop Table View*/}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Timestamp</th>
                      <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">User</th>
                      <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Action</th>
                      <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Entity</th>
                      <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">IP Address</th>
                      <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Level</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {pageItems.map((log) => {
                      const level = log.level || (log.status === "success" ? "info" : log.status === "failed" ? "error" : "info");
                      return (
                        <tr key={log.id} className="hover:bg-blue-50/30 transition-colors group">
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-1.5 text-sm text-gray-600 whitespace-nowrap">
                              <Clock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                              {formatDateTime(log.created_at)}
                            </div>
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                                <User className="w-3.5 h-3.5 text-gray-600" />
                              </div>
                              <span className="text-sm font-medium text-gray-800 truncate max-w-[120px]">{log.user || "System"}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3.5">
                            <Badge className="bg-gray-100 text-gray-700 border-gray-200 text-xs whitespace-nowrap">
                              {log.action || "—"}
                            </Badge>
                          </td>
                          <td className="px-4 py-3.5 text-sm text-gray-600 truncate max-w-[100px]">{log.entity_type || "—"}</td>
                          <td className="px-4 py-3.5 text-sm text-gray-600 font-mono">{log.ip_address || "—"}</td>
                          <td className="px-4 py-3.5">
                            <Badge className={`${getLevelBadge(level)} text-xs flex items-center gap-1.5 whitespace-nowrap`}>
                              {getLevelIcon(level)}
                              {getLevelLabel(level)}
                            </Badge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {logs.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            startIndex={startIndex}
            itemsShown={pageItems.length}
            totalItems={filteredLogs.length}
            onPageChange={setCurrentPage}
          />
        )}
      </Card>
    </>
  );
};

export default ActivityLogsTab;
