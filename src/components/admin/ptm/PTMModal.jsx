/**
 * Ptmmodal view.
 */

import FieldError from "@/components/shared/forms/FieldError";
import { useZodValidation } from "@/hooks/useZodValidation";
import { ptmSchema } from "@/schemas/admin-forms.schema";
import { X, RefreshCw, CheckCircle, Calendar } from "lucide-react";
import Button from "@/components/ui/Button";
import { PTM_TYPES } from "./constants";

/**
 * Helper that handles ptmmodal.
 */
const PTMModal = ({ isOpen, onClose, mode, formData, setFormData, onSave, loading, classes }) => {
  const { errors, validate } = useZodValidation(ptmSchema, formData, isOpen);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
          <h3 className="font-semibold text-gray-800 text-lg flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            {mode === "add" ? "Create PTM" : "Edit PTM"}
          </h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Class <span className="text-red-500">*</span></label>
            <select
              value={formData.class_obj || ""}
              onChange={(e) => setFormData({ ...formData, class_obj: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            >
              <option value="">Select class...</option>
              {classes.map(cls => <option key={cls.id} value={cls.id}>{cls.name}</option>)}
            </select>
<FieldError message={errors.class_obj} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">PTM Name <span className="text-red-500">*</span></label>
            <input
              type="text"
              placeholder="e.g., Term 2 PTM"
              value={formData.name || ""}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
<FieldError message={errors.name} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Type <span className="text-red-500">*</span></label>
            <select
              value={formData.type || "term_review"}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            >
              {Object.entries(PTM_TYPES).map(([key, val]) => <option key={key} value={key}>{val.label}</option>)}
            </select>
<FieldError message={errors.type} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Date <span className="text-red-500">*</span></label>
            <input
              type="date"
              value={formData.date || ""}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
<FieldError message={errors.date} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Description</label>
            <textarea
              rows={2}
              placeholder="Enter PTM description..."
              value={formData.description || ""}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
            />
<FieldError message={errors.description} />
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-2 bg-gray-50/50 rounded-b-2xl">
          <Button variant="outline" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button variant="primary" onClick={() => validate() && onSave()} disabled={loading} className="flex items-center gap-2">
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
            {mode === "add" ? "Create PTM" : "Save Changes"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PTMModal;
