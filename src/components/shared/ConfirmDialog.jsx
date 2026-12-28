/**
 * Confirm dialog view.
 */

import { useEffect, useRef, useState } from "react";
import { registerConfirmDialog } from "@/utils/confirmDialog";

/**
 * Renders the confirm dialog component.
 */
function ConfirmDialog() {
  const dialogRef = useRef(null);
  const resolveRef = useRef(null);
  const [message, setMessage] = useState("");

  useEffect(
    () =>
      registerConfirmDialog((text) => {
        resolveRef.current?.(false);
        setMessage(text);
        if (!dialogRef.current.open) dialogRef.current.showModal();
        return new Promise((resolve) => {
          resolveRef.current = resolve;
        });
      }),
    []
  );

  /**
   * Helper that handles answer.
   */
  const answer = (confirmed) => {
    resolveRef.current?.(confirmed);
    resolveRef.current = null;
    dialogRef.current.close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="confirm-dialog-message"
      onCancel={(event) => {
        event.preventDefault();
        answer(false);
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-white p-6 shadow-xl backdrop:bg-black/40"
    >
      <p id="confirm-dialog-message" className="text-sm font-medium text-gray-800">
        {message}
      </p>
      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          autoFocus
          onClick={() => answer(false)}
          className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => answer(true)}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Confirm
        </button>
      </div>
    </dialog>
  );
}

export default ConfirmDialog;
