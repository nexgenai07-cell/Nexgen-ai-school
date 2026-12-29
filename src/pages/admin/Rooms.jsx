/**
 * Rooms view.
 *
 * Data comes from: @/api/academics.api
 */

import { useListQuery } from "@/hooks/useListQuery";
import { useDebounce } from "@/hooks/useDebounce";
import SchemaForm from "@/components/shared/forms/SchemaForm";
import { EmptyState, ErrorState, LoadingState } from "@/components/shared/ListState";
import { roomSchema } from "@/schemas/academics.schema";
import { useState, useMemo, useCallback } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  X,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  MapPin,
  DoorOpen,
} from "lucide-react";
import PageHeader from "@/components/layouts/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { FadeIn } from "@/components/admin/animations/index.jsx";
import Pagination from "@/components/admin/common/TablePagination";
import ConfirmDialog from "@/components/admin/common/ConfirmModal";
import * as academicsEndpoints from "@/api/academics.api";

const FIELDS = [
  { name: "name", label: "Room Name", placeholder: "e.g., Room 101", required: true },
  { name: "location", label: "Location", placeholder: "e.g., Block A" },
  { name: "capacity", label: "Capacity", type: "number", placeholder: "e.g., 40" },
];

/**
 * Renders the rooms component.
 */
const Rooms = () => {
  const { items: rooms, setItems: setRooms, loading, errored, refetch: fetchRooms } = useListQuery(
    "admin-rooms",
    academicsEndpoints.fetchRooms
  );
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm);
  const [currentPage, setCurrentPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [deletingRoom, setDeletingRoom] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    capacity: "",
  });
  const pageSize = 10;


  const showToast = useCallback((message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);


  /**
   * Helper that handles open add.
   */
  const openAdd = () => {
    setEditingRoom(null);
    setFormData({ name: "", location: "", capacity: "" });
    setModalOpen(true);
  };

  /**
   * Helper that handles open edit.
   */
  const openEdit = (room) => {
    setEditingRoom(room);
    setFormData({
      name: room.name || "",
      location: room.location || "",
      capacity: room.capacity || "",
    });
    setModalOpen(true);
  };

  /**
   * Helper that handles open detail.
   */
  const openDetail = (room) => {
    setSelectedRoom(room);
    setDetailModalOpen(true);
  };

  /**
   * Helper that handles close modal.
   */
  const closeModal = () => {
    setModalOpen(false);
    setEditingRoom(null);
  };

  /**
   * Helper that handles close detail modal.
   */
  const closeDetailModal = () => {
    setDetailModalOpen(false);
    setSelectedRoom(null);
  };

  /**
   * Event handler for submit.
   */
  const handleSubmit = async (values) => {
    setSaving(true);
    try {
      const payload = {
        name: values.name,
        location: values.location,
        capacity: Number(values.capacity) || 0,
      };

      if (editingRoom) {
        const response = await academicsEndpoints.updateRoomsById(editingRoom.id, payload);
        setRooms(rooms.map(r => r.id === editingRoom.id ? { ...r, ...response.data } : r));
        showToast("Room updated successfully", "success");
      } else {
        const response = await academicsEndpoints.createRooms(payload);
        setRooms([response.data, ...rooms]);
        showToast("Room created successfully", "success");
      }
      setModalOpen(false);
      setEditingRoom(null);
    } catch (error) {
      console.error("Failed to save room:", error);
      showToast(error.response?.data?.detail || "Failed to save room", "error");
      return error.response?.data;
    } finally {
      setSaving(false);
    }
  };

  /**
   * Event handler for delete.
   */
  const handleDelete = async () => {
    setSaving(true);
    try {
      await academicsEndpoints.removeRoomsById(deletingRoom.id);
      setRooms(rooms.filter(r => r.id !== deletingRoom.id));
      showToast("Room deleted successfully", "success");
      setDeletingRoom(null);
    } catch (error) {
      console.error("Failed to delete room:", error);
      showToast("Failed to delete room", "error");
    } finally {
      setSaving(false);
    }
  };

  const filtered = useMemo(() => {
    return rooms.filter(r => {
      if (!debouncedSearchTerm) return true;
      const search = debouncedSearchTerm.toLowerCase();
      return (r.name || "").toLowerCase().includes(search) ||
             (r.location || "").toLowerCase().includes(search);
    });
  }, [rooms, debouncedSearchTerm]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const pageItems = filtered.slice(startIndex, startIndex + pageSize);

  const stats = useMemo(() => {
    const total = rooms.length;
    const totalCapacity = rooms.reduce((sum, r) => sum + (Number(r.capacity) || 0), 0);
    return { total, totalCapacity };
  }, [rooms]);

  if (loading) return <LoadingState label="Loading rooms..." />;

  return (
    <FadeIn>
      <div className="space-y-4 sm:space-y-6 px-3 sm:px-4 lg:px-6">
        {/* Page Header*/}
        <PageHeader 
          title="Rooms"
          subtitle="Manage all rooms and facilities"
          actions={
            <div className="flex items-center gap-2 sm:gap-3">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => fetchRooms()}
                className="min-h-[36px] sm:min-h-[40px]"
              >
                <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                <span className="hidden xs:inline">Refresh</span>
              </Button>
              <Button 
                variant="primary" 
                size="sm"
                onClick={openAdd}
                className="min-h-[36px] sm:min-h-[40px]"
              >
                <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                <span className="hidden xs:inline">Add Room</span>
                <span className="xs:hidden">Add</span>
              </Button>
            </div>
          }
        />


        {/* Stats Cards*/}
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
          <Card className="p-3 sm:p-4 md:p-5 border-l-4 border-l-blue-500">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Rooms</p>
            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">{stats.total}</p>
            <p className="text-xs text-gray-400 mt-1">All rooms</p>
          </Card>
          <Card className="p-3 sm:p-4 md:p-5 border-l-4 border-l-green-500">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Capacity</p>
            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-green-600">{stats.totalCapacity}</p>
            <p className="text-xs text-gray-400 mt-1">Across all rooms</p>
          </Card>
        </div>

        {/* Main Card with Table*/}
        <Card className="overflow-hidden shadow-sm border border-gray-100">
          {/* Search Bar*/}
          <div className="p-3 sm:p-4 border-b border-gray-100 bg-gray-50/60">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or location..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-2.5 bg-white border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm sm:text-base"
              />
            </div>
          </div>

          {/* Table*/}
          <div className="overflow-x-auto">
            {pageItems.length === 0 ? (
              errored ? (
                <ErrorState title="Could not load rooms" onRetry={() => fetchRooms()} />
              ) : (
                <EmptyState
                  icon={DoorOpen}
                  title={searchTerm ? "No rooms match your search" : "No rooms found"}
                  description={searchTerm ? "Try different search words" : "Add a room to get started"}
                  actionLabel="Add Room"
                  onAction={searchTerm ? undefined : openAdd}
                />
              )
            ) : (
              <table className="w-full min-w-[500px] sm:min-w-[600px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Room</th>
                    <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider hidden sm:table-cell">Location</th>
                    <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Capacity</th>
                    <th className="text-right px-3 sm:px-4 py-2.5 sm:py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {pageItems.map((room) => (
                    <tr key={room.id} className="hover:bg-blue-50/30 transition-colors group">
                      <td className="px-3 sm:px-4 py-2.5 sm:py-3.5">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs sm:text-sm lg:text-base font-semibold shadow-sm">
                            {room.name?.charAt(0).toUpperCase() || "R"}
                          </div>
                          <span className="text-sm sm:text-base font-medium text-gray-800 truncate max-w-[100px] sm:max-w-[150px]">
                            {room.name || "—"}
                          </span>
                        </div>
                        {/* Location shown below on small screens*/}
                        <div className="sm:hidden mt-1 flex items-center gap-1 text-xs text-gray-500">
                          <MapPin className="w-3 h-3" />
                          <span className="truncate">{room.location || "—"}</span>
                        </div>
                      </td>
                      <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 hidden sm:table-cell">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-400" />
                          <span className="text-sm text-gray-600">{room.location || "—"}</span>
                        </div>
                      </td>
                      <td className="px-3 sm:px-4 py-2.5 sm:py-3.5">
                        <span className="font-semibold text-sm sm:text-base text-gray-800">{room.capacity || 0}</span>
                      </td>
                      <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-right">
                        <div className="flex items-center justify-end gap-0.5 sm:gap-1">
                          <button 
                            onClick={() => openDetail(room)} 
                            className="p-1.5 sm:p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors"
                            title="View details"
                          >
                            <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>
                          <button 
                            onClick={() => openEdit(room)} 
                            className="p-1.5 sm:p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors"
                            title="Edit room"
                          >
                            <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>
                          <button 
                            onClick={() => setDeletingRoom(room)} 
                            className="p-1.5 sm:p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors"
                            title="Delete room"
                          >
                            <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {rooms.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              startIndex={startIndex}
              itemsShown={pageItems.length}
              totalItems={filtered.length}
              onPageChange={setCurrentPage}
            />
          )}
        </Card>
      </div>

      {/* Add/Edit Modal*/}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeModal} />
          <div className="relative w-full max-w-[95%] sm:max-w-md bg-white rounded-xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-xl sm:rounded-t-2xl">
              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">
                {editingRoom ? "Edit Room" : "Add New Room"}
              </h3>
              <button onClick={closeModal} className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
            <SchemaForm
              schema={roomSchema}
              fields={FIELDS}
              defaultValues={formData}
              onSubmit={handleSubmit}
              onCancel={closeModal}
              saving={saving}
              submitLabel={editingRoom ? "Update Room" : "Create Room"}
            />
          </div>
        </div>
      )}

      {/* Delete Confirmation*/}
      {deletingRoom && (
        <ConfirmDialog
          open={true}
          title="Delete this room?"
          message={`This permanently removes "${deletingRoom.name}".`}
          confirmLabel="Delete Room"
          onConfirm={handleDelete}
          onCancel={() => setDeletingRoom(null)}
          loading={saving}
        />
      )}

      {/* Detail Modal*/}
      {detailModalOpen && selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeDetailModal} />
          <div className="relative w-full max-w-[95%] sm:max-w-md bg-white rounded-xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="relative px-4 sm:px-6 py-4 sm:py-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-t-xl sm:rounded-t-2xl">
              <button 
                onClick={closeDetailModal} 
                className="absolute top-3 sm:top-4 right-3 sm:right-4 p-1.5 rounded-lg bg-white/20 text-white hover:bg-white/30 transition-colors"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-xl sm:text-2xl lg:text-3xl font-bold shadow-lg">
                  {selectedRoom.name?.charAt(0).toUpperCase() || "R"}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white">
                    {selectedRoom.name || "—"}
                  </h3>
                  <p className="text-sm text-white/80">{selectedRoom.location || "No location"}</p>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-gray-50 rounded-lg sm:rounded-xl p-3 sm:p-4">
                  <div className="flex items-center gap-2 text-gray-500 mb-1">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span className="text-xs font-medium uppercase tracking-wider">Location</span>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-gray-800">
                    {selectedRoom.location || "—"}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg sm:rounded-xl p-3 sm:p-4">
                  <div className="flex items-center gap-2 text-gray-500 mb-1">
                    <DoorOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span className="text-xs font-medium uppercase tracking-wider">Capacity</span>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-gray-800">
                    {selectedRoom.capacity || 0}
                  </p>
                </div>
              </div>
            </div>
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-end gap-2 sm:gap-3 bg-gray-50/50 rounded-b-xl sm:rounded-b-2xl">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => { closeDetailModal(); openEdit(selectedRoom); }}
                className="w-full sm:w-auto min-h-[36px] sm:min-h-[40px]"
              >
                <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" /> Edit
              </Button>
              <Button 
                variant="primary" 
                size="sm"
                onClick={closeDetailModal}
                className="w-full sm:w-auto min-h-[36px] sm:min-h-[40px]"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification*/}
      {toast && (
        <div className={`fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 ${
          toast.type === "success" ? "bg-emerald-600" : "bg-red-600"
        } text-white text-sm px-3 sm:px-5 py-2.5 sm:py-3 rounded-lg sm:rounded-xl shadow-xl flex items-center gap-2 max-w-[90%] sm:max-w-md`}>
          {toast.type === "success" ? (
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
          )}
          <span className="text-xs sm:text-sm">{toast.message}</span>
        </div>
      )}
    </FadeIn>
  );
};

export default Rooms;