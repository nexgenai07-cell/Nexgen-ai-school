let failedPath = null;
const listeners = new Set();

const publish = (path) => {
  failedPath = path;
  listeners.forEach((listener) => listener());
};

export const reportLoadError = () => publish(window.location.pathname);

export const clearLoadError = () => publish(null);

export const getFailedPath = () => failedPath;

export const subscribeToLoadErrors = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
