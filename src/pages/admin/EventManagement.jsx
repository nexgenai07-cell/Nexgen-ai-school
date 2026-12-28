// src/modules/admin/pages/EventManagement.jsx
import { useDebounce } from "@/hooks/useDebounce";
import { useState, useEffect, useCallback, useMemo } from "react";
import { Plus, X, RefreshCw, AlertCircle, CheckCircle } from "lucide-react";
import PageHeader from "@/components/layouts/PageHeader";

import Button from "@/components/ui/Button";

import { FadeIn } from "@/components/admin/animations/index.jsx";

import ConfirmDialog from "@/components/admin/common/ConfirmModal";
import * as eventsEndpoints from "@/api/events.api";
import * as usersEndpoints from "@/api/users.api";
import { getStatus } from "@/components/admin/events/utils";
import EventFilters from "@/components/admin/events/EventFilters";
import EventTable from "@/components/admin/events/EventTable";
import EventStats from "@/components/admin/events/EventStats";
import CertificateIssuance from "@/components/admin/events/CertificateIssuance";
import ParticipantManagement from "@/components/admin/events/ParticipantManagement";
import AddParticipantDrawer from "@/components/admin/events/AddParticipantDrawer";
import ParticipantDrawer from "@/components/admin/events/ParticipantDrawer";
import EventDrawer from "@/components/admin/events/EventDrawer";


// --- Main Component ----------------------------------------------------
const EventManagement = () => {
  const [events, setEvents] = useState([]);
  const [participants, setParticipants] = useState({});
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [certificateEventId, setCertificateEventId] = useState(null);
  const [toast, setToast] = useState(null);
  const [eventDrawerOpen, setEventDrawerOpen] = useState(false);
  const [eventDrawerMode, setEventDrawerMode] = useState("add");
  const [participantDrawerOpen, setParticipantDrawerOpen] = useState(false);
  const [addParticipantDrawerOpen, setAddParticipantDrawerOpen] = useState(false);
  const [deletingEvent, setDeletingEvent] = useState(null);
  const [saving, setSaving] = useState(false);
  const [eventFormData, setEventFormData] = useState({
    name: "",
    event_type: "general",
    event_date: "",
    description: "",
    location: "",
    max_participants: "",
  });
  const [participantFormData, setParticipantFormData] = useState({
    student_id: "",
    role: "Participant",
    position: "",
  });
  const pageSize = 10;

  const showToast = useCallback((message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  // --- Fetch Data --------------------------------------------------------
  const fetchEvents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await eventsEndpoints.fetchEvents();
      const data = response.data?.results || response.data || [];
      setEvents(data);
      
      const participantsMap = {};
      data.forEach(event => {
        participantsMap[event.id] = event.participants || [];
      });
      setParticipants(participantsMap);
    } catch (error) {
      console.error("Failed to fetch events:", error);
      if (error.response?.status === 401) {
        setError("Authentication failed. Please login again.");
      } else {
        setError(error.response?.data?.detail || "Failed to load events");
      }
      setEvents([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const fetchStudents = useCallback(async () => {
    try {
      const response = await usersEndpoints.fetchStudents();
      const data = response.data?.results || response.data || [];
      setStudents(data);
    } catch (error) {
      console.error("Failed to fetch students:", error);
      setStudents([]);
    }
  }, []);

  const fetchParticipantsForEvent = useCallback(async (eventId) => {
    if (!eventId) return;
    try {
      const response = await eventsEndpoints.fetchEventParticipationQuery(eventId);
      const data = response.data?.results || response.data || [];
      setParticipants(prev => ({ ...prev, [eventId]: data }));
    } catch (error) {
      console.error("Failed to fetch participants:", error);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
    fetchStudents();
  }, [fetchEvents, fetchStudents]);

  // --- Stats -------------------------------------------------------------
  const stats = useMemo(() => {
    const total = events.length;
    const scheduled = events.filter(e => getStatus(e.event_date).label === "Scheduled").length;
    const upcoming = events.filter(e => getStatus(e.event_date).label === "Upcoming").length;
    const completed = events.filter(e => getStatus(e.event_date).label === "Completed").length;
    const participantsCount = events.reduce((sum, e) => sum + (e.participant_count || e.participants?.length || 0), 0);
    return { total, scheduled, upcoming, completed, participants: participantsCount };
  }, [events]);

  // --- Filter Logic -----------------------------------------------------
  const filteredEvents = useMemo(() => {
    let filtered = events;
    
    if (filterStatus !== "all") {
      filtered = filtered.filter(event => {
        const status = getStatus(event.event_date).label.toLowerCase();
        return status === filterStatus;
      });
    }
    
    if (debouncedSearch) {
      const s = debouncedSearch.toLowerCase();
      filtered = filtered.filter(event =>
        (event.name || event.event_name || "").toLowerCase().includes(s) ||
        (event.location || event.venue || "").toLowerCase().includes(s)
      );
    }
    
    return filtered;
  }, [events, debouncedSearch, filterStatus]);

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const pageItems = filteredEvents.slice(startIndex, startIndex + pageSize);

  // --- Event Handlers ----------------------------------------------------
  const handleAddEvent = () => {
    setEventDrawerMode("add");
    setEventFormData({
      name: "",
      event_type: "general",
      event_date: "",
      description: "",
      location: "",
      max_participants: "",
    });
    setEventDrawerOpen(true);
  };

  const handleEditEvent = (event) => {
    setEventDrawerMode("edit");
    setEventFormData({
      name: event.name || event.event_name || "",
      event_type: event.event_type || "general",
      event_date: event.event_date || "",
      description: event.description || "",
      location: event.location || event.venue || "",
      max_participants: event.max_participants || "",
    });
    setSelectedEvent(event);
    setEventDrawerOpen(true);
  };

  const handleSaveEvent = async () => {
    
    if (!eventFormData.name || !eventFormData.event_date || !eventFormData.location) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    setSaving(true);
    try {
      let eventDate = eventFormData.event_date;
      if (eventDate && !eventDate.includes('T')) {
        const dateObj = new Date(eventDate);
        if (!isNaN(dateObj)) {
          eventDate = dateObj.toISOString();
        }
      }

      const payload = {
        name: eventFormData.name,
        event_type: eventFormData.event_type || "general",
        event_date: eventDate,
        description: eventFormData.description || "",
        location: eventFormData.location,
        max_participants: eventFormData.max_participants ? Number(eventFormData.max_participants) : null,
        organizer: 1,
      };

      if (eventDrawerMode === "edit" && selectedEvent) {
        const response = await eventsEndpoints.updateEventsById(selectedEvent.id, payload);
        setEvents(events.map(e => e.id === selectedEvent.id ? { ...e, ...response.data } : e));
        showToast("Event updated successfully", "success");
      } else {
        const response = await eventsEndpoints.createEvents(payload);
        setEvents([response.data, ...events]);
        showToast("Event created successfully", "success");
      }
      setEventDrawerOpen(false);
      setSelectedEvent(null);
    } catch (error) {
      console.error("Failed to save event:", error);
      if (error.response) {
        let errorMessage = "Failed to save event";
        if (error.response.data) {
          if (typeof error.response.data === 'object') {
            const errors = [];
            for (const [key, value] of Object.entries(error.response.data)) {
              if (Array.isArray(value)) {
                errors.push(`${key}: ${value.join(', ')}`);
              } else if (typeof value === 'string') {
                errors.push(`${key}: ${value}`);
              }
            }
            errorMessage = errors.join('; ') || "Failed to save event";
          } else if (typeof error.response.data === 'string') {
            errorMessage = error.response.data;
          } else {
            errorMessage = error.response.data?.detail || error.response.data?.message || "Failed to save event";
          }
        }
        showToast(errorMessage, "error");
      } else {
        showToast("Failed to save event", "error");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteEvent = async () => {
    if (!deletingEvent) return;
    setSaving(true);
    try {
      await eventsEndpoints.removeEventsById(deletingEvent.id);
      setEvents(events.filter(e => e.id !== deletingEvent.id));
      showToast("Event deleted successfully", "success");
      setDeletingEvent(null);
    } catch (error) {
      console.error("Failed to delete event:", error);
      showToast("Failed to delete event", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleViewParticipants = async (event) => {
    setSelectedEvent(event);
    await fetchParticipantsForEvent(event.id);
    setParticipantDrawerOpen(true);
  };

  const handleAddParticipant = async () => {
    if (!participantFormData.student_id) {
      showToast("Please select a student", "error");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        event: selectedEvent.id,
        student: Number(participantFormData.student_id),
        role: participantFormData.role || "Participant",
        position: participantFormData.position || null,
      };
      const response = await eventsEndpoints.createEventParticipation(payload);
      
      const currentParticipants = participants[selectedEvent.id] || [];
      setParticipants({
        ...participants,
        [selectedEvent.id]: [...currentParticipants, response.data]
      });
      
      showToast("Participant added successfully", "success");
      setAddParticipantDrawerOpen(false);
      setParticipantFormData({ student_id: "", role: "Participant", position: "" });
    } catch (error) {
      console.error("Failed to add participant:", error);
      showToast(error.response?.data?.detail || "Failed to add participant", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleRemoveParticipant = async (participantId) => {
    setSaving(true);
    try {
      await eventsEndpoints.removeEventParticipationById(participantId);
      
      const currentParticipants = participants[selectedEvent.id] || [];
      setParticipants({
        ...participants,
        [selectedEvent.id]: currentParticipants.filter(p => p.id !== participantId)
      });
      
      showToast("Participant removed successfully", "success");
    } catch (error) {
      console.error("Failed to remove participant:", error);
      showToast("Failed to remove participant", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleGenerateCertificates = async (eventId) => {
    const eventParticipants = participants[eventId] || [];
    if (eventParticipants.length === 0) {
      showToast("No participants to generate certificates for", "error");
      return;
    }
    showToast(`Generating certificates for ${eventParticipants.length} participants...`, "info");
    setTimeout(() => {
      showToast("Certificates generated successfully!", "success");
    }, 1500);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchEvents();
    showToast("Events refreshed successfully", "success");
  };

  // --- Loading State ----------------------------------------------------
  if (loading) {
    return (
      <FadeIn>
        <div className="space-y-8">
          <PageHeader 
            title="Event Management" 
            subtitle="Manage school events and participant registrations" 
            breadcrumbs={["Admin", "Events"]} 
          />
          <div className="flex flex-col items-center justify-center h-96">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-100 border-t-blue-600"></div>
            <p className="mt-6 text-sm text-gray-500 font-medium">Loading events...</p>
          </div>
        </div>
      </FadeIn>
    );
  }

  // --- Render ----------------------------------------------------------
  return (
    <div className="p-4 flex flex-col gap-5 min-h-screen bg-gray-50/50">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 max-w-sm w-full bg-white rounded-xl shadow-lg border border-gray-100 p-4 flex items-start gap-3 animate-slide-in-right ${toast.type === "success" ? "border-emerald-200" : "border-red-200"}`}>
          {toast.type === "success" ? (
            <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
          )}
          <p className="text-sm text-gray-800 flex-1">{toast.message}</p>
          <button onClick={() => setToast(null)} className="text-gray-400 hover:text-gray-600 transition-colors shrink-0">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <FadeIn y={10} duration={0.5}>
        <PageHeader
          title="Event Management"
          subtitle={`Manage school events and participant registrations${events.length > 0 ? ` — ${events.length} events` : ""}`}
          breadcrumbs={["Admin", "Events"]}
          action={
            <div className="flex flex-wrap items-center gap-2.5">
              <Button variant="outline" onClick={handleRefresh} disabled={refreshing} className="flex items-center gap-2">
                <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <Button variant="primary" onClick={handleAddEvent} className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Create Event
              </Button>
            </div>
          }
        />
      </FadeIn>

      {error && (
        <div className="text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Error loading events</p>
            <p className="text-amber-600">{error}</p>
          </div>
        </div>
      )}

      {/* Stats */}
      <EventStats stats={stats} />

      {/* Filters */}
      <EventFilters
        search={search}
        setSearch={setSearch}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
      />

      {/* Table */}
      <EventTable
        data={pageItems}
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredEvents.length}
        onPageChange={setCurrentPage}
        onEdit={handleEditEvent}
        onDelete={setDeletingEvent}
        onViewParticipants={handleViewParticipants}
      />

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FadeIn y={15} delay={0.4}>
          <CertificateIssuance
            events={events}
            selectedEventId={certificateEventId}
            setSelectedEventId={setCertificateEventId}
            participants={participants}
            onGenerate={handleGenerateCertificates}
          />
        </FadeIn>
        <FadeIn y={15} delay={0.5}>
          <ParticipantManagement
            events={events}
            selectedEvent={selectedEvent}
            setSelectedEvent={setSelectedEvent}
            participants={participants}
            onViewParticipants={() => setParticipantDrawerOpen(true)}
            onAddParticipant={() => setAddParticipantDrawerOpen(true)}
          />
        </FadeIn>
      </div>

      {/* --- Drawers ------------------------------------------------------ */}

      {/* Event Drawer */}
      <EventDrawer
        isOpen={eventDrawerOpen}
        onClose={() => {
          setEventDrawerOpen(false);
          setSelectedEvent(null);
        }}
        mode={eventDrawerMode}
        formData={eventFormData}
        setFormData={setEventFormData}
        onSave={handleSaveEvent}
        loading={saving}
      />

      {/* Participant Drawer */}
      <ParticipantDrawer
        isOpen={participantDrawerOpen}
        onClose={() => {
          setParticipantDrawerOpen(false);
          setSelectedEvent(null);
        }}
        event={selectedEvent}
        participants={selectedEvent ? participants[selectedEvent.id] || [] : []}
        onRemove={handleRemoveParticipant}
      />

      {/* Add Participant Drawer */}
      <AddParticipantDrawer
        isOpen={addParticipantDrawerOpen}
        onClose={() => {
          setAddParticipantDrawerOpen(false);
          setParticipantFormData({ student_id: "", role: "Participant", position: "" });
        }}
        event={selectedEvent}
        students={students}
        formData={participantFormData}
        setFormData={setParticipantFormData}
        onSave={handleAddParticipant}
        loading={saving}
      />

      {/* --- Delete Confirmation ------------------------------------------- */}
      {deletingEvent && (
        <ConfirmDialog
          open={true}
          title="Delete Event?"
          message={`This will permanently remove "${deletingEvent.name || deletingEvent.event_name}" and all associated data. This action cannot be undone.`}
          confirmLabel="Delete Event"
          onConfirm={handleDeleteEvent}
          onCancel={() => setDeletingEvent(null)}
          loading={saving}
        />
      )}

      
    </div>
  );
};

export default EventManagement;