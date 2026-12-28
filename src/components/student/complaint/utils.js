/**
 * Definitions and helpers for utils.
 */

// ─── Smart Name Resolution

/**
 * Loads sender name.
 */
export const getSenderName = (message) => {
  if (!message) return null;
  //  1. PRIORITY: Use sender_name from API (new field!)
  if (message.sender_name && message.sender_name !== 'null') return message.sender_name;
  // 2. FALLBACK: Use sender object
  if (message.sender) {
    if (typeof message.sender === 'string') return message.sender;
    if (message.sender.name) return message.sender.name;
    if (message.sender.sender_name) return message.sender.sender_name;
  }
  return null;
};

/**
 * Loads receiver name.
 */
export const getReceiverName = (message) => {
  if (!message) return null;
  //  1. PRIORITY: Use receiver_name from API (new field!)
  if (message.receiver_name && message.receiver_name !== 'null') return message.receiver_name;
  // 2. FALLBACK: Use receiver object
  if (message.receiver) {
    if (typeof message.receiver === 'string') return message.receiver;
    if (message.receiver.name) return message.receiver.name;
    if (message.receiver.receiver_name) return message.receiver.receiver_name;
  }
  return null;
};

/**
 * Loads user name.
 */
export const getUserName = (profile) => {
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
