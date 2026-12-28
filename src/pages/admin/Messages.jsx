/**
 * Messages view.
 *
 * Data comes from: @/api/communication.api
 */

import { useDebounce } from "@/hooks/useDebounce";
import { useState, useEffect, useCallback, useMemo } from "react";
import { RefreshCw, AlertCircle, CheckCircle, Mail, Inbox } from "lucide-react";
import PageHeader from "@/components/layouts/PageHeader";
import { Badge } from "@/components/ui/Badge";

import { FadeIn } from "@/components/admin/animations/index.jsx";

import ConfirmDialog from "@/components/admin/common/ConfirmModal";
import * as communicationEndpoints from "@/api/communication.api";
import MessagesTab from "@/components/admin/messages/MessagesTab";
import NotificationsTab from "@/components/admin/messages/NotificationsTab";
import ComposeMessageModal from "@/components/admin/messages/ComposeMessageModal";
import ViewMessageModal from "@/components/admin/messages/ViewMessageModal";


/**
 * Renders the messages component.
 */
const Messages = () => {
  // Tab State
  const [activeTab, setActiveTab] = useState("messages");

  // Messages State
  const [messages, setMessages] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [messagesError, setMessagesError] = useState(false);
  const [messagesErrorMessage, setMessagesErrorMessage] = useState("");
  const [messagesSearchTerm, setMessagesSearchTerm] = useState("");
  const debouncedMessagesSearchTerm = useDebounce(messagesSearchTerm);
  const [messagesCurrentPage, setMessagesCurrentPage] = useState(1);
  const [messagesFilterStatus, setMessagesFilterStatus] = useState("all");

  // Notifications State
  const [notifications, setNotifications] = useState([]);
  const [loadingNotifications, setLoadingNotifications] = useState(true);
  const [notificationsError, setNotificationsError] = useState(false);
  const [notificationsErrorMessage, setNotificationsErrorMessage] = useState("");
  const [notificationsSearchTerm, setNotificationsSearchTerm] = useState("");
  const debouncedNotificationsSearchTerm = useDebounce(notificationsSearchTerm);
  const [notificationsCurrentPage, setNotificationsCurrentPage] = useState(1);
  const [notificationsFilterType, setNotificationsFilterType] = useState("all");

  // UI State
  const [refreshing, setRefreshing] = useState(false);
  const [composeOpen, setComposeOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyTo, setReplyTo] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingItem, setDeletingItem] = useState(null);
  const [toast, setToast] = useState(null);
  const pageSize = 10;

  const showToast = useCallback((message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const fetchMessages = useCallback(async () => {
    setLoadingMessages(true);
    setMessagesError(false);
    setMessagesErrorMessage("");
    try {
      const response = await communicationEndpoints.fetchMessages();
      const data = response.data?.results || response.data || [];
      setMessages(data);
    } catch (error) {
      console.error("Failed to fetch messages:", error);
      setMessagesError(true);
      setMessagesErrorMessage(error.response?.data?.detail || "Failed to load messages");
      setMessages([]);
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  const fetchNotifications = useCallback(async () => {
    setLoadingNotifications(true);
    setNotificationsError(false);
    setNotificationsErrorMessage("");
    try {
      const response = await communicationEndpoints.fetchNotifications();
      const data = response.data?.results || response.data || [];
      setNotifications(data);
    } catch (error) {
      console.error("Failed to fetch notifications:", error);
      setNotificationsError(true);
      setNotificationsErrorMessage(error.response?.data?.detail || "Failed to load notifications");
      setNotifications([]);
    } finally {
      setLoadingNotifications(false);
    }
  }, []);

  const fetchAllData = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([
      fetchMessages(),
      fetchNotifications(),
    ]);
    setRefreshing(false);
  }, [fetchMessages, fetchNotifications]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const sendMessage = useCallback(async (formData) => {
    if (!formData.receiver || !formData.message) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        receiver: formData.receiver,
        subject: formData.subject || "No Subject",
        message: formData.message,
        is_read: false,
      };
      const response = await communicationEndpoints.createMessages(payload);
      setMessages(prev => [response.data, ...prev]);
      showToast("Message sent successfully", "success");
      setComposeOpen(false);
      setReplyTo(null);
    } catch (error) {
      console.error("Failed to send message:", error);
      showToast(error.response?.data?.detail || "Failed to send message", "error");
    } finally {
      setSaving(false);
    }
  }, [showToast]);

  const deleteMessage = useCallback(async (message) => {
    if (!message) return;
    setSaving(true);
    try {
      await communicationEndpoints.removeMessagesById(message.id);
      setMessages(prev => prev.filter(m => m.id !== message.id));
      showToast("Message deleted", "success");
      setDeletingItem(null);
    } catch (error) {
      console.error("Failed to delete message:", error);
      showToast("Failed to delete message", "error");
    } finally {
      setSaving(false);
    }
  }, [showToast]);

  const markNotificationAsRead = useCallback(async (notification) => {
    try {
      await communicationEndpoints.updateNotificationsById(notification.id, { is_read: true });
      setNotifications(prev => prev.map(n => 
        n.id === notification.id ? { ...n, is_read: true } : n
      ));
      showToast("Marked as read", "success");
    } catch (error) {
      console.error("Failed to mark as read:", error);
      showToast("Failed to mark as read", "error");
    }
  }, [showToast]);

  const deleteNotification = useCallback(async (notification) => {
    if (!notification) return;
    setSaving(true);
    try {
      await communicationEndpoints.removeNotificationsById(notification.id);
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
      showToast("Notification deleted", "success");
      setDeletingItem(null);
    } catch (error) {
      console.error("Failed to delete notification:", error);
      showToast("Failed to delete notification", "error");
    } finally {
      setSaving(false);
    }
  }, [showToast]);

  const filteredMessages = useMemo(() => {
    let filtered = messages;
    if (messagesFilterStatus !== "all") {
      filtered = filtered.filter(m => 
        messagesFilterStatus === "read" ? m.is_read : !m.is_read
      );
    }
    if (debouncedMessagesSearchTerm) {
      const search = debouncedMessagesSearchTerm.toLowerCase();
      filtered = filtered.filter(m =>
        (m.subject || "").toLowerCase().includes(search) ||
        (m.sender || "").toLowerCase().includes(search) ||
        (m.receiver || "").toLowerCase().includes(search)
      );
    }
    return filtered;
  }, [messages, debouncedMessagesSearchTerm, messagesFilterStatus]);

  const filteredNotifications = useMemo(() => {
    let filtered = notifications;
    if (notificationsFilterType !== "all") {
      filtered = filtered.filter(n => n.type === notificationsFilterType);
    }
    if (debouncedNotificationsSearchTerm) {
      const search = debouncedNotificationsSearchTerm.toLowerCase();
      filtered = filtered.filter(n =>
        (n.title || "").toLowerCase().includes(search) ||
        (n.message || "").toLowerCase().includes(search) ||
        (n.user || "").toLowerCase().includes(search)
      );
    }
    return filtered;
  }, [notifications, debouncedNotificationsSearchTerm, notificationsFilterType]);

  const messagesTotalPages = Math.max(1, Math.ceil(filteredMessages.length / pageSize));
  const messagesStartIndex = (messagesCurrentPage - 1) * pageSize;
  const messagesPageItems = filteredMessages.slice(messagesStartIndex, messagesStartIndex + pageSize);

  const notificationsTotalPages = Math.max(1, Math.ceil(filteredNotifications.length / pageSize));
  const notificationsStartIndex = (notificationsCurrentPage - 1) * pageSize;
  const notificationsPageItems = filteredNotifications.slice(notificationsStartIndex, notificationsStartIndex + pageSize);

  const hasActiveFilters = messagesFilterStatus !== "all" || messagesSearchTerm;

  const clearFilters = useCallback(() => {
    setMessagesSearchTerm("");
    setMessagesFilterStatus("all");
  }, []);

  const tabs = [
    { id: "messages", label: "Messages", icon: <Mail className="w-3 h-3 sm:w-4 sm:h-4" />, count: messages.length },
    { id: "notifications", label: "Notifications", icon: <Inbox className="w-3 h-3 sm:w-4 sm:h-4" />, count: notifications.length },
  ];

  return (
    <FadeIn>
      <div className="space-y-6 md:space-y-8 px-4 sm:px-6 md:px-8">
        <PageHeader
          title="Messages"
          subtitle={`Manage all messages and communications${messages.length > 0 ? ` — ${messages.length} messages` : ""}`}
          breadcrumbs={["Admin", "Messages"]}
          icon={Mail}
          action={
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <button onClick={fetchAllData} disabled={refreshing} className="hidden sm:inline-flex items-center gap-1 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all disabled:opacity-50">
                <RefreshCw className={`w-3.5 h-3.5 md:w-4 md:h-4 ${refreshing ? "animate-spin" : ""}`} />
                Refresh
              </button>
            </div>
          }
        />

        {/* Tabs*/}
        <div className="border-b border-gray-200 overflow-x-auto">
          <nav className="flex gap-0.5 sm:gap-1 -mb-px min-w-max" aria-label="Tabs">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`
                  flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-medium border-b-2 transition-all duration-200 whitespace-nowrap
                  ${isActive ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"}
                `}>
                  {tab.icon}
                  <span className="hidden xs:inline">{tab.label}</span>
                  <span className="xs:hidden">{tab.id.charAt(0).toUpperCase()}</span>
                  <Badge className={isActive ? "bg-blue-100 text-blue-600 text-[8px] sm:text-xs" : "bg-gray-100 text-gray-600 text-[8px] sm:text-xs"}>
                    {tab.count}
                  </Badge>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content*/}
        {activeTab === "messages" && (
          <MessagesTab
            messages={messages}
            loading={loadingMessages}
            error={messagesError}
            errorMessage={messagesErrorMessage}
            searchTerm={messagesSearchTerm}
            setSearchTerm={setMessagesSearchTerm}
            currentPage={messagesCurrentPage}
            setCurrentPage={setMessagesCurrentPage}
            filterStatus={messagesFilterStatus}
            setFilterStatus={setMessagesFilterStatus}
            hasActiveFilters={hasActiveFilters}
            clearFilters={clearFilters}
            totalPages={messagesTotalPages}
            startIndex={messagesStartIndex}
            pageItems={messagesPageItems}
            filteredMessages={filteredMessages}
            openCompose={() => {
              setReplyTo(null);
              setComposeOpen(true);
            }}
            openView={(message) => {
              setSelectedMessage(message);
              setViewOpen(true);
              if (!message.is_read) {
                setMessages(prev => prev.map(m => 
                  m.id === message.id ? { ...m, is_read: true } : m
                ));
              }
            }}
            openReply={(message) => {
              setReplyTo(message);
              setComposeOpen(true);
            }}
            deleteMessage={(message) => setDeletingItem(message)}
          />
        )}

        {activeTab === "notifications" && (
          <NotificationsTab
            notifications={notifications}
            loading={loadingNotifications}
            error={notificationsError}
            errorMessage={notificationsErrorMessage}
            searchTerm={notificationsSearchTerm}
            setSearchTerm={setNotificationsSearchTerm}
            currentPage={notificationsCurrentPage}
            setCurrentPage={setNotificationsCurrentPage}
            filterType={notificationsFilterType}
            setFilterType={setNotificationsFilterType}
            totalPages={notificationsTotalPages}
            startIndex={notificationsStartIndex}
            pageItems={notificationsPageItems}
            filteredNotifications={filteredNotifications}
            markAsRead={markNotificationAsRead}
            deleteNotification={(notification) => setDeletingItem(notification)}
          />
        )}
      </div>

      {/* Compose/Reply Modal*/}
      <ComposeMessageModal
        isOpen={composeOpen}
        onClose={() => {
          setComposeOpen(false);
          setReplyTo(null);
        }}
        onSend={sendMessage}
        saving={saving}
        replyTo={replyTo}
      />

      {/* View Message Modal*/}
      <ViewMessageModal
        isOpen={viewOpen}
        onClose={() => {
          setViewOpen(false);
          setSelectedMessage(null);
        }}
        message={selectedMessage}
      />

      {/* Delete Confirmation*/}
      {deletingItem && (
        <ConfirmDialog
          open={true}
          title="Delete this item?"
          message={`Are you sure you want to delete "${deletingItem.subject || deletingItem.title || 'this item'}"? This action cannot be undone.`}
          confirmLabel="Delete"
          onConfirm={() => {
            if (activeTab === "messages") {
              deleteMessage(deletingItem);
            } else {
              deleteNotification(deletingItem);
            }
            setDeletingItem(null);
          }}
          onCancel={() => setDeletingItem(null)}
          loading={saving}
        />
      )}

      {/* Toast*/}
      {toast && (
        <div className={`fixed bottom-4 md:bottom-6 left-4 right-4 md:left-auto md:right-6 z-50 ${
          toast.type === "success" ? "bg-emerald-600" : 
          toast.type === "error" ? "bg-red-600" : "bg-blue-600"
        } text-white text-xs md:text-sm px-4 md:px-5 py-3 rounded-xl shadow-xl animate-in slide-in-from-bottom-4 duration-300 flex items-center gap-2 max-w-full md:max-w-md`}>
          {toast.type === "success" && <CheckCircle className="w-4 h-4 shrink-0" />}
          {toast.type === "error" && <AlertCircle className="w-4 h-4 shrink-0" />}
          <span className="break-words">{toast.message}</span>
        </div>
      )}
    </FadeIn>
  );
};

export default Messages;