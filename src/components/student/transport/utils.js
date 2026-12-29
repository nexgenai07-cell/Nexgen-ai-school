/**
 * Definitions and helpers for utils.
 */

// ─── Smart Name Resolution

/**
 * Loads bus number.
 */
export const getBusNumber = (busStudent) => {
  if (!busStudent) return "N/A";
  //  1. PRIORITY: Use bus_number from API (new field!)
  if (busStudent.bus_number && busStudent.bus_number !== 'null') return busStudent.bus_number;
  // 2. FALLBACK: Use bus object
  if (busStudent.bus) {
    if (typeof busStudent.bus === 'string') return busStudent.bus;
    if (busStudent.bus.bus_no) return busStudent.bus.bus_no;
    if (busStudent.bus.bus_number) return busStudent.bus.bus_number;
  }
  return "N/A";
};

/**
 * Loads student name.
 */
export const getStudentName = (busStudent) => {
  if (!busStudent) return "N/A";
  //  1. PRIORITY: Use student_name from API (new field!)
  if (busStudent.student_name && busStudent.student_name !== 'null') return busStudent.student_name;
  // 2. FALLBACK: Use student object
  if (busStudent.student) {
    if (typeof busStudent.student === 'string') return busStudent.student;
    if (busStudent.student.name) return busStudent.student.name;
    if (busStudent.student.student_name) return busStudent.student.student_name;
  }
  return "N/A";
};

/**
 * Loads pickup stop name.
 */
export const getPickupStopName = (busStudent) => {
  if (!busStudent) return "N/A";
  //  1. PRIORITY: Use pickup_stop_name from API (new field!)
  if (busStudent.pickup_stop_name && busStudent.pickup_stop_name !== 'null') return busStudent.pickup_stop_name;
  // 2. FALLBACK: Use pickup_stop object
  if (busStudent.pickup_stop) {
    if (typeof busStudent.pickup_stop === 'string') return busStudent.pickup_stop;
    if (busStudent.pickup_stop.name) return busStudent.pickup_stop.name;
    if (busStudent.pickup_stop.pickup_stop_name) return busStudent.pickup_stop.pickup_stop_name;
  }
  return "N/A";
};

/**
 * Loads drop stop name.
 */
export const getDropStopName = (busStudent) => {
  if (!busStudent) return "N/A";
  //  1. PRIORITY: Use drop_stop_name from API (new field!)
  if (busStudent.drop_stop_name && busStudent.drop_stop_name !== 'null') return busStudent.drop_stop_name;
  // 2. FALLBACK: Use drop_stop object
  if (busStudent.drop_stop) {
    if (typeof busStudent.drop_stop === 'string') return busStudent.drop_stop;
    if (busStudent.drop_stop.name) return busStudent.drop_stop.name;
    if (busStudent.drop_stop.drop_stop_name) return busStudent.drop_stop.drop_stop_name;
  }
  return "N/A";
};

/**
 * Loads route name.
 */
export const getRouteName = (busStudent, routes) => {
  if (!busStudent) return "N/A";
  const routeId = busStudent.route || busStudent.route_id || busStudent.bus?.route;
  if (!routeId) return "N/A";
  const route = routes?.find(r => r.id === routeId);
  return route?.name || route?.route_name || "N/A";
};
