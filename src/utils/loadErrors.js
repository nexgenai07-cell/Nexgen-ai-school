/**
 * Definitions and helpers for load errors.
 */

let failedPath = null;
const listeners = new Set();

/**
 * Helper that handles publish.
 */
const publish = (path) => {
  failedPath = path;
  listeners.forEach((listener) => listener());
};

/**
 * Helper that handles report load error.
 */
export const reportLoadError = () => publish(window.location.pathname);

/**
 * Clears load error.
 */
export const clearLoadError = () => publish(null);

/**
 * Loads failed path.
 */
export const getFailedPath = () => failedPath;

/**
 * Helper that handles subscribe to load errors.
 */
export const subscribeToLoadErrors = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
