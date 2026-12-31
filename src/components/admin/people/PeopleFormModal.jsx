/**
 * Modal form described by a list of fields. Errors returned while saving are
 * shown inside the form so the entered values are kept.
 */
import { useState } from "react";
import { X } from "lucide-react";
import { getApiErrorMessage } from "@/utils/apiError";

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

function PeopleFormModal({ title, fields, initialValues, onSubmit, onClose }) {
  const [values, setValues] = useState(initialValues);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value, type, files } = event.target;
    setValues((current) => ({ ...current, [name]: type === "file" ? files[0] : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await onSubmit(values);
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to save."));
      setSaving(false);
    }
  };

  const visibleFields = fields.filter((field) => !field.hidden?.(values));

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4">
      <form
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="flex max-h-[92dvh] w-full max-w-2xl flex-col rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3 sm:px-6">
          <h2 className="text-lg font-bold text-gray-900">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-2 hover:bg-gray-100">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 overflow-y-auto p-4 sm:grid-cols-2 sm:p-6">
          {visibleFields.map((field) => {
            const common = {
              name: field.name,
              ...(field.type !== "file" && { value: values[field.name] ?? "" }),
              onChange: handleChange,
              required: field.required,
              className: inputClass,
            };
            return (
              <label key={field.name} className="block min-w-0 space-y-1 text-sm font-medium text-gray-700">
                <span>
                  {field.label}
                  {field.required && <span className="text-red-500"> *</span>}
                </span>
                {field.type === "select" ? (
                  <select {...common}>
                    <option value="">Select</option>
                    {field.options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea {...common} rows={3} />
                ) : (
                  <>
                    <input {...common} type={field.type || "text"} minLength={field.minLength} min={field.min} max={field.max} step={field.step} accept={field.accept} list={field.suggestions ? `${field.name}-options` : undefined} />
                    {field.suggestions && (
                      <datalist id={`${field.name}-options`}>
                        {field.suggestions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </datalist>
                    )}
                  </>
                )}
              </label>
            );
          })}
        </div>

        {error && (
          <p role="alert" className="mx-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:mx-6">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-2 px-4 py-3 sm:px-6">
          <button type="button" onClick={onClose} className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium">
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default PeopleFormModal;
