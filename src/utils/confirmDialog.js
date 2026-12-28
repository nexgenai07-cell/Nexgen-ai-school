let openDialog = null;

export const registerConfirmDialog = (handler) => {
  openDialog = handler;
  return () => {
    openDialog = null;
  };
};

export const confirmDialog = (message) =>
  openDialog ? openDialog(message) : Promise.resolve(false);
