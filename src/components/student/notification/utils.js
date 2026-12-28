/**
 * Definitions and helpers for utils.
 */

// ─── Smart Name Resolution

/**
 * Loads user name.
 */
export const getUserName = (notification) => {
  if (!notification) return null;
  //  1. PRIORITY: Use user_name from API (new field!)
  if (notification.user_name && notification.user_name !== 'null') return notification.user_name;
  // 2. FALLBACK: Use user object
  if (notification.user) {
    if (typeof notification.user === 'string') return notification.user;
    if (notification.user.name) return notification.user.name;
    if (notification.user.user_name) return notification.user.user_name;
  }
  return null;
};

/**
 * Loads sender name.
 */
export const getSenderName = (notification) => {
  if (!notification) return null;
  //  1. PRIORITY: Use sender_name from API (new field!)
  if (notification.sender_name && notification.sender_name !== 'null') return notification.sender_name;
  // 2. FALLBACK: Use sender object
  if (notification.sender) {
    if (typeof notification.sender === 'string') return notification.sender;
    if (notification.sender.name) return notification.sender.name;
    if (notification.sender.sender_name) return notification.sender.sender_name;
  }
  return null;
};

/**
 * Loads profile name.
 */
export const getProfileName = (profile) => {
  if (!profile) return null;
  if (profile.user_name && profile.user_name !== 'null') return profile.user_name;
  if (profile.user) {
    if (typeof profile.user === 'string') return profile.user;
    if (profile.user.name) return profile.user.name;
    if (profile.user.user_name) return profile.user.user_name;
  }
  if (profile.name) return profile.name;
  return null;
};
