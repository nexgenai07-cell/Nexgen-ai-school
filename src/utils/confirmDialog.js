/**
 * Definitions and helpers for confirm dialog.
 */

let openDialog = null;

/**
 * Helper that handles register confirm dialog.
 */
export const registerConfirmDialog = (handler) => {
  openDialog = handler;
  return () => {
    openDialog = null;
  };
};

/**
 * Helper that handles confirm dialog.
 */
export const confirmDialog = (message) =>
  openDialog ? openDialog(message) : Promise.resolve(false);
