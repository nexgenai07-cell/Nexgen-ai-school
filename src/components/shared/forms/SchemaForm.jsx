/**
 * Schema form view.
 */

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, Loader2 } from "lucide-react";

const controlClass =
  "w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition focus:ring-2";

/**
 * Helper that handles state class.
 */
const stateClass = (hasError) =>
  hasError
    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
    : "border-gray-200 focus:border-blue-500 focus:ring-blue-500";

/**
 * Renders the schema form component.
 */
function SchemaForm({ schema, fields, defaultValues, onSubmit, onCancel, saving, submitLabel }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), mode: "onTouched", defaultValues });

  const busy = saving || isSubmitting;

  /**
   * Helper that handles submit.
   */
  const submit = async (values) => {
    const serverErrors = await onSubmit(values);
    if (!serverErrors || typeof serverErrors !== "object") return;

    fields.forEach(({ name, serverName = name }) => {
      const message = [serverErrors[serverName]].flat()[0];
      if (message) setError(name, { message: String(message) }, { shouldFocus: true });
    });
  };

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="space-y-4 p-4 sm:p-6">
      {fields.map(({ name, label, type = "text", placeholder, options, required }) => {
        const error = errors[name]?.message;
        const id = `field-${name}`;
        const shared = {
          id,
          placeholder,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${id}-error` : undefined,
          className: `${controlClass} ${stateClass(error)}`,
          ...register(name),
        };

        return (
          <div key={name}>
            <label htmlFor={id} className="mb-1 block text-sm font-medium text-gray-600">
              {label} {required && <span className="text-red-500">*</span>}
            </label>
            {type === "textarea" ? (
              <textarea rows={3} {...shared} />
            ) : type === "select" ? (
              <select {...shared}>
                {options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={type === "number" ? "text" : type}
                inputMode={type === "number" ? "numeric" : undefined}
                autoComplete={type === "password" ? "new-password" : undefined}
                {...shared}
              />
            )}
            {error && (
              <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-600">
                {error}
              </p>
            )}
          </div>
        );
      })}

      <div className="flex flex-col-reverse justify-end gap-3 pt-2 sm:flex-row">
        <button
          type="button"
          onClick={onCancel}
          disabled={busy}
          className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />}
          {busy ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default SchemaForm;
