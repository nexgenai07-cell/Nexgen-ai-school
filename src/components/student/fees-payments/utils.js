/**
 * Definitions and helpers for utils.
 */

// ─── Smart Name Resolution

/**
 * Loads student name.
 */
export const getStudentName = (item) => {
  if (!item) return null;
  if (item.student_name && item.student_name !== 'null') return item.student_name;
  if (item.student) {
    if (typeof item.student === 'string') return item.student;
    if (item.student.name) return item.student.name;
    if (item.student.student_name) return item.student.student_name;
  }
  return null;
};

/**
 * Loads fee title.
 */
export const getFeeTitle = (item) => {
  if (!item) return "Fee";
  //  1. PRIORITY: Use fee_structure_title from API (new field!)
  if (item.fee_structure_title && item.fee_structure_title !== 'null') {
    return item.fee_structure_title;
  }
  //  2. FALLBACK: Use fee_title from API (new field!)
  if (item.fee_title && item.fee_title !== 'null') {
    return item.fee_title;
  }
  //  3. FALLBACK: Use fee_structure object
  if (item.fee_structure) {
    if (typeof item.fee_structure === 'string') return item.fee_structure;
    if (item.fee_structure.title) return item.fee_structure.title;
    if (item.fee_structure.fee_structure_title) return item.fee_structure.fee_structure_title;
  }
  //  4. Check if it's a fee object directly
  if (item.title) return item.title;
  return "Fee";
};

/**
 * Loads changed by name.
 */
export const getChangedByName = (item) => {
  if (!item) return null;
  if (item.changed_by_name && item.changed_by_name !== 'null') return item.changed_by_name;
  if (item.changed_by) {
    if (typeof item.changed_by === 'string') return item.changed_by;
    if (item.changed_by.name) return item.changed_by.name;
    if (item.changed_by.changed_by_name) return item.changed_by.changed_by_name;
  }
  return null;
};
