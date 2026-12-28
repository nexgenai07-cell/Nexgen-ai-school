/**
 * Definitions and helpers for utils.
 */

// ─── Smart Name Resolution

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

/**
 * Loads class name.
 */
export const getClassName = (profile) => {
  if (!profile) return null;
  if (profile.class_name && profile.class_name !== 'null') return profile.class_name;
  if (profile.class_obj) {
    if (typeof profile.class_obj === 'string') return profile.class_obj;
    if (profile.class_obj.name) return profile.class_obj.name;
    if (profile.class_obj.class_name) return profile.class_obj.class_name;
  }
  return null;
};

/**
 * Loads parent name.
 */
export const getParentName = (profile) => {
  if (!profile) return null;
  if (profile.parent_name && profile.parent_name !== 'null') return profile.parent_name;
  if (profile.parent) {
    if (typeof profile.parent === 'string') return profile.parent;
    if (profile.parent.name) return profile.parent.name;
    if (profile.parent.parent_name) return profile.parent.parent_name;
  }
  return null;
};
