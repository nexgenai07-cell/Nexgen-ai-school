/**
 * Messages tab view.
 */

import { EmptyState } from "@/components/shared/ListState";
import { useMemo } from "react";
import { Search, Plus, Trash2, Eye, X, AlertCircle, CheckCircle, MessageSquare, Mail, Clock, Reply } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Pagination from "@/components/admin/common/TablePagination";
import { formatDateTime } from "./utils";

/**
 * Renders the messages tab component.
 */
const MessagesTab = ({ 
  messages, loading, error, errorMessage,
  searchTerm, setSearchTerm,
  currentPage, setCurrentPage,
  filterStatus, setFilterStatus,
  hasActiveFilters, clearFilters,
  totalPages, startIndex, pageItems, filteredMessages,
  openCompose, openView, openReply, deleteMessage
}) => {
  const stats = useMemo(() => ({
    total: messages.length,
    read: messages.filter(m => m.is_read).length,
    unread: messages.filter(m => !m.is_read).length,
  }), [messages]);

  return (
    <>
      {error && (
        <div className="text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-3 md:px-4 py-3 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 md:w-5 md:h-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="font-medium">Error loading messages</p>
            <p className="text-amber-600 break-words">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Stats*/}
      <div className="grid grid-cols-3 gap-3 md:gap-4">
        <Card className="p-3 md:p-4 border-l-4 border-l-blue-500">
          <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Total</p>
          <p className="text-xl md:text-2xl font-bold text-gray-800">{stats.total}</p>
          <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">All messages</p>
        </Card>
        <Card className="p-3 md:p-4 border-l-4 border-l-emerald-500">
          <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Read</p>
          <p className="text-xl md:text-2xl font-bold text-emerald-600">{stats.read}</p>
          <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">Read messages</p>
        </Card>
        <Card className="p-3 md:p-4 border-l-4 border-l-amber-500">
          <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Unread</p>
          <p className="text-xl md:text-2xl font-bold text-amber-600">{stats.unread}</p>
          <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">Unread messages</p>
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
                  placeholder="Search by subject, sender, or receiver..."
                  value={searchTerm}
                  onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-9 md:pl-10 pr-4 py-2 md:py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-xs md:text-sm"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                <select
                  value={filterStatus}
                  onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }}
                  className="px-3 md:px-4 py-2 md:py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-xs md:text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="read">Read</option>
                  <option value="unread">Unread</option>
                </select>
                {hasActiveFilters && (
                  <button onClick={clearFilters} className="px-3 md:px-4 py-2 md:py-2.5 text-xs md:text-sm font-medium text-gray-500 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all flex items-center gap-1">
                    <X className="w-3 h-3 md:w-3.5 md:h-3.5" /> Clear
                  </button>
                )}
                <button onClick={openCompose} className="px-3 md:px-5 py-2 md:py-2.5 text-xs md:text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:from-blue-700 hover:to-blue-800 shadow-md shadow-blue-600/25 transition-all duration-200 flex items-center gap-1 md:gap-2">
                  <Plus className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  <span className="hidden xs:inline">Compose</span>
                  <span className="xs:hidden">New</span>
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
            <EmptyState icon={MessageSquare} title="No messages found" description="Messages will appear here when communication is sent" />
          ) : (
            <>
              {/* Mobile Card View*/}
              <div className="block md:hidden">
                <div className="divide-y divide-gray-100">
                  {pageItems.map((message) => (
                    <div key={message.id} className={`p-4 hover:bg-blue-50/30 transition-colors ${!message.is_read ? "bg-blue-50/10" : ""}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                              <Mail className={`w-4 h-4 ${!message.is_read ? "text-blue-600" : "text-gray-400"}`} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className={`font-medium text-sm truncate ${!message.is_read ? "text-gray-900" : "text-gray-700"}`}>
                                {message.subject || "—"}
                              </p>
                              {!message.is_read && (
                                <span className="text-[10px] text-blue-600">New</span>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 mt-1 text-xs text-gray-500">
                            <span>From: {message.sender || "—"}</span>
                            <span>•</span>
                            <span>To: {message.receiver || "—"}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-[10px] text-gray-400">
                            <Clock className="w-3 h-3" />
                            {formatDateTime(message.created_at)}
                          </div>
                          <div className="mt-1.5">
                            <Badge className={`${message.is_read ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-amber-50 text-amber-700 border-amber-200"} text-[10px] flex items-center gap-1`}>
                              {message.is_read ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                              {message.is_read ? "Read" : "Unread"}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 ml-2">
                          <button onClick={() => openView(message)} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button onClick={() => openReply(message)} className="p-2 rounded-lg hover:bg-purple-50 text-purple-600 transition-all" title="Reply">
                            <Reply className="w-4 h-4" />
                          </button>
                          <button onClick={() => deleteMessage(message)} className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-all" title="Delete">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Desktop Table View*/}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Subject</th>
                      <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Sender</th>
                      <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Receiver</th>
                      <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Sent</th>
                      <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                      <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {pageItems.map((message) => (
                      <tr key={message.id} className={`hover:bg-blue-50/30 transition-colors group ${!message.is_read ? "bg-blue-50/10" : ""}`}>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                              <Mail className={`w-4 h-4 ${!message.is_read ? "text-blue-600" : "text-gray-400"}`} />
                            </div>
                            <div className="min-w-0">
                              <p className={`font-medium text-sm truncate max-w-[150px] ${!message.is_read ? "text-gray-900" : "text-gray-700"}`}>
                                {message.subject || "—"}
                              </p>
                              {!message.is_read && (
                                <span className="text-[10px] text-blue-600">New</span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-sm text-gray-600 truncate max-w-[120px]">{message.sender || "—"}</td>
                        <td className="px-4 py-3.5 text-sm text-gray-600 truncate max-w-[120px]">{message.receiver || "—"}</td>
                        <td className="px-4 py-3.5 text-sm text-gray-600 whitespace-nowrap">{formatDateTime(message.created_at)}</td>
                        <td className="px-4 py-3.5">
                          <Badge className={`${message.is_read ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-amber-50 text-amber-700 border-amber-200"} text-xs flex items-center gap-1.5 px-2.5 py-1 whitespace-nowrap`}>
                            {message.is_read ? <CheckCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                            {message.is_read ? "Read" : "Unread"}
                          </Badge>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <div className="flex items-center justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => openView(message)} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button onClick={() => openReply(message)} className="p-2 rounded-lg hover:bg-purple-50 text-purple-600 transition-all" title="Reply">
                              <Reply className="w-4 h-4" />
                            </button>
                            <button onClick={() => deleteMessage(message)} className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-all" title="Delete">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {messages.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            startIndex={startIndex}
            itemsShown={pageItems.length}
            totalItems={filteredMessages.length}
            onPageChange={setCurrentPage}
          />
        )}
      </Card>
    </>
  );
};

export default MessagesTab;
