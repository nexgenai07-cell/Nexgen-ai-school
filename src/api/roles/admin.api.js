/**
 * API requests for the admin feature.
 */

import api from "@/lib/axiosInstance";

const ENDPOINTS = {
  USERS: "/users/users/",
  STUDENTS: "/users/students/",
  TEACHERS: "/users/teachers/",
  PARENTS: "/users/parents/",
  STAFF: "/users/staff/",
  CLASSES: "/academics/classes/",
  SECTIONS: "/academics/sections/",
  SUBJECTS: "/academics/subjects/",
  ROOMS: "/academics/rooms/",
  CLASS_SUBJECTS: "/academics/class-subjects/",
  TIMETABLE: "/academics/timetable/",
};

// --- Role Configuration

export const ROLE_CONFIG = {
  admin: {
    label: "Admin",
    value: "admin",
    color: "bg-purple-600",
    permissions: ["all"],
  },
  teacher: {
    label: "Teacher",
    value: "teacher",
    color: "bg-blue-600",
    permissions: ["view_students", "manage_attendance", "manage_assignments"],
  },
  student: {
    label: "Student",
    value: "student",
    color: "bg-green-600",
    permissions: ["view_own_profile", "view_own_attendance"],
  },
  parent: {
    label: "Parent",
    value: "parent",
    color: "bg-orange-600",
    permissions: ["view_child_profile", "view_child_attendance"],
  },
  staff: {
    label: "Staff",
    value: "staff",
    color: "bg-gray-600",
    permissions: ["view_own_profile", "manage_transport"],
  },
};

export const ROLE_OPTIONS = Object.values(ROLE_CONFIG).map(role => ({
  label: role.label,
  value: role.value,
}));

// --- User Management
export const getUsers = async (params) => {
  return api.get(ENDPOINTS.USERS, { params });
};

/**
 * Creates user.
 * Endpoint: POST ENDPOINTS.USERS
 */
export const createUser = async (data) => {
  return api.post(ENDPOINTS.USERS, data);
};

/**
 * Updates user.
 * Endpoint: PATCH {ENDPOINTS}{id}/
 */
export const updateUser = async (id, data) => {
  return api.patch(`${ENDPOINTS.USERS}${id}/`, data);
};

/**
 * Deletes user.
 * Endpoint: DELETE {ENDPOINTS}{id}/
 */
export const deleteUser = async (id) => {
  return api.delete(`${ENDPOINTS.USERS}${id}/`);
};

// --- Parent Profiles
export const getParentProfiles = async (params) => {
  return api.get(ENDPOINTS.PARENTS, { params });
};

/**
 * Loads parent profile.
 * Endpoint: GET {ENDPOINTS}{id}/
 */
export const getParentProfile = async (id) => {
  return api.get(`${ENDPOINTS.PARENTS}${id}/`);
};

/**
 * Creates parent profile.
 * Endpoint: POST ENDPOINTS.PARENTS
 */
export const createParentProfile = async (data) => {
  return api.post(ENDPOINTS.PARENTS, data);
};

/**
 * Updates parent profile.
 * Endpoint: PATCH {ENDPOINTS}{id}/
 */
export const updateParentProfile = async (id, data) => {
  return api.patch(`${ENDPOINTS.PARENTS}${id}/`, data);
};

/**
 * Deletes parent profile.
 * Endpoint: DELETE {ENDPOINTS}{id}/
 */
export const deleteParentProfile = async (id) => {
  return api.delete(`${ENDPOINTS.PARENTS}${id}/`);
};

// --- Student Profiles
export const getStudentProfiles = async (params) => {
  return api.get(ENDPOINTS.STUDENTS, { params });
};

/**
 * Loads student profile.
 * Endpoint: GET {ENDPOINTS}{id}/
 */
export const getStudentProfile = async (id) => {
  return api.get(`${ENDPOINTS.STUDENTS}${id}/`);
};

/**
 * Creates student profile.
 * Endpoint: POST ENDPOINTS.STUDENTS
 */
export const createStudentProfile = async (data) => {
  return api.post(ENDPOINTS.STUDENTS, data);
};

/**
 * Updates student profile.
 * Endpoint: PATCH {ENDPOINTS}{id}/
 */
export const updateStudentProfile = async (id, data) => {
  return api.patch(`${ENDPOINTS.STUDENTS}${id}/`, data);
};

/**
 * Deletes student profile.
 * Endpoint: DELETE {ENDPOINTS}{id}/
 */
export const deleteStudentProfile = async (id) => {
  return api.delete(`${ENDPOINTS.STUDENTS}${id}/`);
};

// --- Teacher Profiles
export const getTeacherProfiles = async (params) => {
  return api.get(ENDPOINTS.TEACHERS, { params });
};

/**
 * Loads teacher profile.
 * Endpoint: GET {ENDPOINTS}{id}/
 */
export const getTeacherProfile = async (id) => {
  return api.get(`${ENDPOINTS.TEACHERS}${id}/`);
};

/**
 * Creates teacher profile.
 * Endpoint: POST ENDPOINTS.TEACHERS
 */
export const createTeacherProfile = async (data) => {
  return api.post(ENDPOINTS.TEACHERS, data);
};

/**
 * Updates teacher profile.
 * Endpoint: PATCH {ENDPOINTS}{id}/
 */
export const updateTeacherProfile = async (id, data) => {
  return api.patch(`${ENDPOINTS.TEACHERS}${id}/`, data);
};

/**
 * Deletes teacher profile.
 * Endpoint: DELETE {ENDPOINTS}{id}/
 */
export const deleteTeacherProfile = async (id) => {
  return api.delete(`${ENDPOINTS.TEACHERS}${id}/`);
};

// --- Staff Profiles
export const getStaffProfiles = async (params) => {
  return api.get(ENDPOINTS.STAFF, { params });
};

/**
 * Loads staff profile.
 * Endpoint: GET {ENDPOINTS}{id}/
 */
export const getStaffProfile = async (id) => {
  return api.get(`${ENDPOINTS.STAFF}${id}/`);
};

/**
 * Creates staff profile.
 * Endpoint: POST ENDPOINTS.STAFF
 */
export const createStaffProfile = async (data) => {
  return api.post(ENDPOINTS.STAFF, data);
};

/**
 * Updates staff profile.
 * Endpoint: PATCH {ENDPOINTS}{id}/
 */
export const updateStaffProfile = async (id, data) => {
  return api.patch(`${ENDPOINTS.STAFF}${id}/`, data);
};

/**
 * Deletes staff profile.
 * Endpoint: DELETE {ENDPOINTS}{id}/
 */
export const deleteStaffProfile = async (id) => {
  return api.delete(`${ENDPOINTS.STAFF}${id}/`);
};

// --- Admin Profiles
export const getAdminProfiles = async (params) => {
  return api.get(ENDPOINTS.USERS, { params });
};

/**
 * Loads admin profile.
 * Endpoint: GET {ENDPOINTS}{id}/
 */
export const getAdminProfile = async (id) => {
  return api.get(`${ENDPOINTS.USERS}${id}/`);
};

/**
 * Creates admin profile.
 * Endpoint: POST ENDPOINTS.USERS
 */
export const createAdminProfile = async (data) => {
  return api.post(ENDPOINTS.USERS, data);
};

/**
 * Updates admin profile.
 * Endpoint: PATCH {ENDPOINTS}{id}/
 */
export const updateAdminProfile = async (id, data) => {
  return api.patch(`${ENDPOINTS.USERS}${id}/`, data);
};

/**
 * Deletes admin profile.
 * Endpoint: DELETE {ENDPOINTS}{id}/
 */
export const deleteAdminProfile = async (id) => {
  return api.delete(`${ENDPOINTS.USERS}${id}/`);
};

// --- Merge Users
const toList = (value) => {
  const data = value?.data ?? value;
  const list = data?.results ?? data;
  return Array.isArray(list) ? list : [];
};

/**
 * Handles the merge with users operation.
 */
export const mergeWithUsers = (profileResponse, userResponse) => {
  const profiles = toList(profileResponse);
  const users = toList(userResponse);
  
  return profiles.map(profile => {
    const user = users.find(u => u.id === profile.user);
    return {
      ...profile,
      user: user || null,
      name: user?.name || 'Unknown',
      email: user?.email || '',
      status: user?.status || 'inactive',
    };
  });
};

// --- Role Profile (Generic)
export const createRoleProfile = async (role, data) => {
  const endpoints = {
    admin: ENDPOINTS.USERS,
    teacher: ENDPOINTS.TEACHERS,
    student: ENDPOINTS.STUDENTS,
    parent: ENDPOINTS.PARENTS,
    staff: ENDPOINTS.STAFF,
  };
  
  const endpoint = endpoints[role];
  if (!endpoint) {
    throw new Error(`Invalid role: ${role}`);
  }
  
  return api.post(endpoint, data);
};

/**
 * Updates role profile.
 * Endpoint: PATCH {endpoint}{id}/
 */
export const updateRoleProfile = async (role, id, data) => {
  const endpoints = {
    admin: ENDPOINTS.USERS,
    teacher: ENDPOINTS.TEACHERS,
    student: ENDPOINTS.STUDENTS,
    parent: ENDPOINTS.PARENTS,
    staff: ENDPOINTS.STAFF,
  };
  
  const endpoint = endpoints[role];
  if (!endpoint) {
    throw new Error(`Invalid role: ${role}`);
  }
  
  return api.patch(`${endpoint}${id}/`, data);
};

/**
 * Deletes role profile.
 * Endpoint: DELETE {endpoint}{id}/
 */
export const deleteRoleProfile = async (role, id) => {
  const endpoints = {
    admin: ENDPOINTS.USERS,
    teacher: ENDPOINTS.TEACHERS,
    student: ENDPOINTS.STUDENTS,
    parent: ENDPOINTS.PARENTS,
    staff: ENDPOINTS.STAFF,
  };
  
  const endpoint = endpoints[role];
  if (!endpoint) {
    throw new Error(`Invalid role: ${role}`);
  }
  
  return api.delete(`${endpoint}${id}/`);
};

/**
 * Loads role profiles.
 * Endpoint: GET endpoint
 */
export const getRoleProfiles = async (role, params) => {
  const endpoints = {
    admin: ENDPOINTS.USERS,
    teacher: ENDPOINTS.TEACHERS,
    student: ENDPOINTS.STUDENTS,
    parent: ENDPOINTS.PARENTS,
    staff: ENDPOINTS.STAFF,
  };
  
  const endpoint = endpoints[role];
  if (!endpoint) {
    throw new Error(`Invalid role: ${role}`);
  }
  
  return api.get(endpoint, { params });
};

/**
 * Loads role profile.
 * Endpoint: GET {endpoint}{id}/
 */
export const getRoleProfile = async (role, id) => {
  const endpoints = {
    admin: ENDPOINTS.USERS,
    teacher: ENDPOINTS.TEACHERS,
    student: ENDPOINTS.STUDENTS,
    parent: ENDPOINTS.PARENTS,
    staff: ENDPOINTS.STAFF,
  };
  
  const endpoint = endpoints[role];
  if (!endpoint) {
    throw new Error(`Invalid role: ${role}`);
  }
  
  return api.get(`${endpoint}${id}/`);
};

// --- Admin Service

const adminService = {
  // Users
  getUsers: (params) => api.get(ENDPOINTS.USERS, { params }),
  /**
   * Creates user.
   * Endpoint: POST ENDPOINTS.USERS
   *
   * @param data The data value used by this request.
   */
  createUser: (data) => api.post(ENDPOINTS.USERS, data),
  /**
   * Updates user.
   * Endpoint: PATCH {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   * @param data The data value used by this request.
   */
  updateUser: (id, data) => api.patch(`${ENDPOINTS.USERS}${id}/`, data),
  /**
   * Deletes user.
   * Endpoint: DELETE {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   */
  deleteUser: (id) => api.delete(`${ENDPOINTS.USERS}${id}/`),
  
  // Students
  getStudents: (params) => api.get(ENDPOINTS.STUDENTS, { params }),
  /**
   * Creates student.
   * Endpoint: POST ENDPOINTS.STUDENTS
   *
   * @param data The data value used by this request.
   */
  createStudent: (data) => api.post(ENDPOINTS.STUDENTS, data),
  /**
   * Updates student.
   * Endpoint: PATCH {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   * @param data The data value used by this request.
   */
  updateStudent: (id, data) => api.patch(`${ENDPOINTS.STUDENTS}${id}/`, data),
  /**
   * Deletes student.
   * Endpoint: DELETE {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   */
  deleteStudent: (id) => api.delete(`${ENDPOINTS.STUDENTS}${id}/`),
  
  // Teachers
  getTeachers: (params) => api.get(ENDPOINTS.TEACHERS, { params }),
  /**
   * Creates teacher.
   * Endpoint: POST ENDPOINTS.TEACHERS
   *
   * @param data The data value used by this request.
   */
  createTeacher: (data) => api.post(ENDPOINTS.TEACHERS, data),
  /**
   * Updates teacher.
   * Endpoint: PATCH {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   * @param data The data value used by this request.
   */
  updateTeacher: (id, data) => api.patch(`${ENDPOINTS.TEACHERS}${id}/`, data),
  /**
   * Deletes teacher.
   * Endpoint: DELETE {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   */
  deleteTeacher: (id) => api.delete(`${ENDPOINTS.TEACHERS}${id}/`),
  
  // Parents
  getParents: (params) => api.get(ENDPOINTS.PARENTS, { params }),
  /**
   * Creates parent.
   * Endpoint: POST ENDPOINTS.PARENTS
   *
   * @param data The data value used by this request.
   */
  createParent: (data) => api.post(ENDPOINTS.PARENTS, data),
  /**
   * Updates parent.
   * Endpoint: PATCH {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   * @param data The data value used by this request.
   */
  updateParent: (id, data) => api.patch(`${ENDPOINTS.PARENTS}${id}/`, data),
  /**
   * Deletes parent.
   * Endpoint: DELETE {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   */
  deleteParent: (id) => api.delete(`${ENDPOINTS.PARENTS}${id}/`),
  
  // Staff
  getStaff: (params) => api.get(ENDPOINTS.STAFF, { params }),
  /**
   * Creates staff.
   * Endpoint: POST ENDPOINTS.STAFF
   *
   * @param data The data value used by this request.
   */
  createStaff: (data) => api.post(ENDPOINTS.STAFF, data),
  /**
   * Updates staff.
   * Endpoint: PATCH {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   * @param data The data value used by this request.
   */
  updateStaff: (id, data) => api.patch(`${ENDPOINTS.STAFF}${id}/`, data),
  /**
   * Deletes staff.
   * Endpoint: DELETE {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   */
  deleteStaff: (id) => api.delete(`${ENDPOINTS.STAFF}${id}/`),
  
  // Academics
  getClasses: (params) => api.get(ENDPOINTS.CLASSES, { params }),
  /**
   * Creates class.
   * Endpoint: POST ENDPOINTS.CLASSES
   *
   * @param data The data value used by this request.
   */
  createClass: (data) => api.post(ENDPOINTS.CLASSES, data),
  /**
   * Updates class.
   * Endpoint: PATCH {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   * @param data The data value used by this request.
   */
  updateClass: (id, data) => api.patch(`${ENDPOINTS.CLASSES}${id}/`, data),
  /**
   * Deletes class.
   * Endpoint: DELETE {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   */
  deleteClass: (id) => api.delete(`${ENDPOINTS.CLASSES}${id}/`),
  
  /**
   * Loads sections.
   * Endpoint: GET ENDPOINTS.SECTIONS
   *
   * @param params The params value used by this request.
   */
  getSections: (params) => api.get(ENDPOINTS.SECTIONS, { params }),
  /**
   * Creates section.
   * Endpoint: POST ENDPOINTS.SECTIONS
   *
   * @param data The data value used by this request.
   */
  createSection: (data) => api.post(ENDPOINTS.SECTIONS, data),
  /**
   * Updates section.
   * Endpoint: PATCH {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   * @param data The data value used by this request.
   */
  updateSection: (id, data) => api.patch(`${ENDPOINTS.SECTIONS}${id}/`, data),
  /**
   * Deletes section.
   * Endpoint: DELETE {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   */
  deleteSection: (id) => api.delete(`${ENDPOINTS.SECTIONS}${id}/`),
  
  /**
   * Loads subjects.
   * Endpoint: GET ENDPOINTS.SUBJECTS
   *
   * @param params The params value used by this request.
   */
  getSubjects: (params) => api.get(ENDPOINTS.SUBJECTS, { params }),
  /**
   * Creates subject.
   * Endpoint: POST ENDPOINTS.SUBJECTS
   *
   * @param data The data value used by this request.
   */
  createSubject: (data) => api.post(ENDPOINTS.SUBJECTS, data),
  /**
   * Updates subject.
   * Endpoint: PATCH {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   * @param data The data value used by this request.
   */
  updateSubject: (id, data) => api.patch(`${ENDPOINTS.SUBJECTS}${id}/`, data),
  /**
   * Deletes subject.
   * Endpoint: DELETE {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   */
  deleteSubject: (id) => api.delete(`${ENDPOINTS.SUBJECTS}${id}/`),
  
  /**
   * Loads rooms.
   * Endpoint: GET ENDPOINTS.ROOMS
   *
   * @param params The params value used by this request.
   */
  getRooms: (params) => api.get(ENDPOINTS.ROOMS, { params }),
  /**
   * Creates room.
   * Endpoint: POST ENDPOINTS.ROOMS
   *
   * @param data The data value used by this request.
   */
  createRoom: (data) => api.post(ENDPOINTS.ROOMS, data),
  /**
   * Updates room.
   * Endpoint: PATCH {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   * @param data The data value used by this request.
   */
  updateRoom: (id, data) => api.patch(`${ENDPOINTS.ROOMS}${id}/`, data),
  /**
   * Deletes room.
   * Endpoint: DELETE {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   */
  deleteRoom: (id) => api.delete(`${ENDPOINTS.ROOMS}${id}/`),
  
  /**
   * Loads class subjects.
   * Endpoint: GET ENDPOINTS.CLASS_SUBJECTS
   *
   * @param params The params value used by this request.
   */
  getClassSubjects: (params) => api.get(ENDPOINTS.CLASS_SUBJECTS, { params }),
  /**
   * Creates class subject.
   * Endpoint: POST ENDPOINTS.CLASS_SUBJECTS
   *
   * @param data The data value used by this request.
   */
  createClassSubject: (data) => api.post(ENDPOINTS.CLASS_SUBJECTS, data),
  /**
   * Updates class subject.
   * Endpoint: PATCH {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   * @param data The data value used by this request.
   */
  updateClassSubject: (id, data) => api.patch(`${ENDPOINTS.CLASS_SUBJECTS}${id}/`, data),
  /**
   * Deletes class subject.
   * Endpoint: DELETE {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   */
  deleteClassSubject: (id) => api.delete(`${ENDPOINTS.CLASS_SUBJECTS}${id}/`),
  
  /**
   * Loads timetable.
   * Endpoint: GET ENDPOINTS.TIMETABLE
   *
   * @param params The params value used by this request.
   */
  getTimetable: (params) => api.get(ENDPOINTS.TIMETABLE, { params }),
  /**
   * Creates timetable.
   * Endpoint: POST ENDPOINTS.TIMETABLE
   *
   * @param data The data value used by this request.
   */
  createTimetable: (data) => api.post(ENDPOINTS.TIMETABLE, data),
  /**
   * Updates timetable.
   * Endpoint: PATCH {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   * @param data The data value used by this request.
   */
  updateTimetable: (id, data) => api.patch(`${ENDPOINTS.TIMETABLE}${id}/`, data),
  /**
   * Deletes timetable.
   * Endpoint: DELETE {ENDPOINTS}{id}/
   *
   * @param id The id value used by this request.
   */
  deleteTimetable: (id) => api.delete(`${ENDPOINTS.TIMETABLE}${id}/`),
};

export default adminService;