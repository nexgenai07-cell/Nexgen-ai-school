
/**
 * PARENT THUNKS - COMPLETE
 *
 * Purpose: Async thunks for parent API calls
 * Used by: parentSlice
 *
 * USAGE OF API fields:
 * - user_name from parent profile (read-only)
 * - student_name from parent links (read-only)
 * - class_name from student data (read-only)
 * - teacher_name from behavior logs (read-only)
 * - sender_name from notifications (read-only)
 *
 * IMPORTANT: These fields are READ-ONLY - only appear in responses.
 * Do NOT send them in POST/PATCH request bodies.
*/

import { createAsyncThunk } from "@reduxjs/toolkit";
import parentService from "@/api/roles/parent.api";

// Helper: Extract data safely

/**
 * Helper that handles extract data.
 */
const extractData = (response) => {
  return response.data?.results || response.data || [];
};

/**
 * Returns a single record from the response.
 */
const extractSingle = (response) => {
  return response.data || response;
};

// Profile

/**
 * Loads profile.
 * Uses parentService.getProfile.
 */
export const fetchProfile = createAsyncThunk(
  "parent/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await parentService.getProfile();
      const data = extractSingle(response);
      
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch profile"
      );
    }
  }
);

/**
 * Updates profile.
 * Uses parentService.updateProfile.
 */
export const updateProfile = createAsyncThunk(
  "parent/updateProfile",
  async (data, { rejectWithValue }) => {
    try {
      //  DO NOT send read-only fields like user_name, user, etc.
      const cleanData = { ...data };
      delete cleanData.user_name;
      delete cleanData.user;
      delete cleanData.created_at;
      delete cleanData.updated_at;
      
      const response = await parentService.updateProfile(cleanData);
      return extractSingle(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to update profile"
      );
    }
  }
);

/**
 * Handles the change password operation.
 * Uses parentService.changePassword.
 */
export const changePassword = createAsyncThunk(
  "parent/changePassword",
  async (data, { rejectWithValue }) => {
    try {
      const response = await parentService.changePassword(data);
      return extractSingle(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to change password"
      );
    }
  }
);

/**
 * Handles the logout all operation.
 * Uses parentService.logoutAll.
 */
export const logoutAll = createAsyncThunk(
  "parent/logoutAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await parentService.logoutAll();
      return extractSingle(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to logout all devices"
      );
    }
  }
);

// Parent Links

/**
 * Loads parent links.
 * Uses parentService.getParentLinks.
 */
export const fetchParentLinks = createAsyncThunk(
  "parent/fetchParentLinks",
  async (_, { rejectWithValue }) => {
    try {
      const response = await parentService.getParentLinks();
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch parent links"
      );
    }
  }
);

/**
 * Loads student by id.
 * Uses parentService.getStudentById.
 */
export const fetchStudentById = createAsyncThunk(
  "parent/fetchStudentById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await parentService.getStudentById(id);
      const data = extractSingle(response);
      
      
      return { studentId: id, data };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch student"
      );
    }
  }
);

// Academics

/**
 * Loads classes.
 * Uses parentService.getClasses.
 */
export const fetchClasses = createAsyncThunk(
  "parent/fetchClasses",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getClasses(params);
      return extractData(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch classes"
      );
    }
  }
);

/**
 * Loads sections.
 * Uses parentService.getSections.
 */
export const fetchSections = createAsyncThunk(
  "parent/fetchSections",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getSections(params);
      return extractData(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch sections"
      );
    }
  }
);

/**
 * Loads subjects.
 * Uses parentService.getSubjects.
 */
export const fetchSubjects = createAsyncThunk(
  "parent/fetchSubjects",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getSubjects(params);
      return extractData(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch subjects"
      );
    }
  }
);

/**
 * Loads class subjects.
 * Uses parentService.getClassSubjects.
 */
export const fetchClassSubjects = createAsyncThunk(
  "parent/fetchClassSubjects",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getClassSubjects(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch class subjects"
      );
    }
  }
);

/**
 * Loads timetable.
 * Uses parentService.getTimetable.
 */
export const fetchTimetable = createAsyncThunk(
  "parent/fetchTimetable",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getTimetable(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch timetable"
      );
    }
  }
);

/**
 * Loads rooms.
 * Uses parentService.getRooms.
 */
export const fetchRooms = createAsyncThunk(
  "parent/fetchRooms",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getRooms(params);
      return extractData(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch rooms"
      );
    }
  }
);

// Attendance

/**
 * Loads attendance.
 * Uses parentService.getAttendance.
 */
export const fetchAttendance = createAsyncThunk(
  "parent/fetchAttendance",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getAttendance(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch attendance"
      );
    }
  }
);

//  Export fetchAttendanceStats
export const fetchAttendanceStats = createAsyncThunk(
  "parent/fetchAttendanceStats",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getAttendance(params);
      const data = extractData(response);
      
      // Calculate stats from attendance data
      const total = data.length;
      const present = data.filter(a => a.status === "present" || a.status === "Present").length;
      const absent = data.filter(a => a.status === "absent" || a.status === "Absent").length;
      const late = data.filter(a => a.status === "late" || a.status === "Late").length;
      const percentage = total > 0 ? Math.round((present / total) * 100) : 0;
      
      const stats = {
        total,
        present,
        absent,
        late,
        percentage,
        present_days: present,
        total_days: total,
      };
      
      
      return stats;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch attendance stats"
      );
    }
  }
);

/**
 * Loads behavior logs.
 * Uses parentService.getBehaviorLogs.
 */
export const fetchBehaviorLogs = createAsyncThunk(
  "parent/fetchBehaviorLogs",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getBehaviorLogs(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch behavior logs"
      );
    }
  }
);

//  ADD THIS - fetchBehaviorStats
export const fetchBehaviorStats = createAsyncThunk(
  "parent/fetchBehaviorStats",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getBehaviorLogs(params);
      const data = extractData(response);
      
      // Calculate stats from behavior logs
      const total = data.length;
      const positive = data.filter(l => l.type === "positive" || l.type === "Positive").length;
      const negative = data.filter(l => l.type === "negative" || l.type === "Negative").length;
      const neutral = data.filter(l => l.type === "neutral" || l.type === "Neutral").length;
      const low = data.filter(l => l.severity === "low" || l.severity === "Low").length;
      const medium = data.filter(l => l.severity === "medium" || l.severity === "Medium").length;
      const high = data.filter(l => l.severity === "high" || l.severity === "High").length;
      
      const stats = {
        total,
        positive,
        negative,
        neutral,
        low,
        medium,
        high,
      };
      
      
      return stats;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch behavior stats"
      );
    }
  }
);

// Exams

/**
 * Loads exams.
 * Uses parentService.getExams.
 */
export const fetchExams = createAsyncThunk(
  "parent/fetchExams",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getExams(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch exams"
      );
    }
  }
);

//  fetchResults - Main export
export const fetchResults = createAsyncThunk(
  "parent/fetchResults",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getResults(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch results"
      );
    }
  }
);
/**
 * Loads complaints.
 * Uses parentService.getComplaints.
 */
export const fetchComplaints = createAsyncThunk(
  "parent/fetchComplaints",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getComplaints(params);
      return extractData(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch complaints"
      );
    }
  }
);

//  ADD THIS - createComplaint
export const createComplaint = createAsyncThunk(
  "parent/createComplaint",
  async (data, { rejectWithValue }) => {
    try {
      //  DO NOT send read-only fields
      const cleanData = { ...data };
      delete cleanData.created_at;
      delete cleanData.updated_at;
      delete cleanData.id;
      
      const response = await parentService.createComplaint(cleanData);
      return extractSingle(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to create complaint"
      );
    }
  }
);
//  ADD THIS - fetchGrades alias for backward compatibility
export const fetchGrades = fetchResults;

/**
 * Loads grade scale.
 * Uses parentService.getGradeScale.
 */
export const fetchGradeScale = createAsyncThunk(
  "parent/fetchGradeScale",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getGradeScale(params);
      return extractData(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch grade scale"
      );
    }
  }
);

//  fetchGradeSummary - Main export
export const fetchGradeSummary = createAsyncThunk(
  "parent/fetchGradeSummary",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getResults(params);
      const data = extractData(response);
      
      // Calculate grade summary
      const subjects = data.map(r => ({
        name: r.exam?.name || r.exam_name || "Exam",
        marks: r.marks_obtained || 0,
        total_marks: r.exam?.total_marks || 100,
        grade: r.grade || "N/A",
      }));
      
      const totalMarks = subjects.reduce((sum, s) => sum + s.marks, 0);
      const totalPossible = subjects.reduce((sum, s) => sum + s.total_marks, 0);
      const average = totalPossible > 0 ? Math.round((totalMarks / totalPossible) * 100) : 0;
      
      const summary = {
        average,
        highest: Math.max(...subjects.map(s => s.marks), 0),
        lowest: Math.min(...subjects.map(s => s.marks), 0),
        total: subjects.length,
        subjects: subjects,
        percentage: average,
      };
      
      
      return summary;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch grade summary"
      );
    }
  }
);

// Assignments

/**
 * Loads assignments.
 * Uses parentService.getAssignments.
 */
export const fetchAssignments = createAsyncThunk(
  "parent/fetchAssignments",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getAssignments(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch assignments"
      );
    }
  }
);

/**
 * Loads submissions.
 * Uses parentService.getSubmissions.
 */
export const fetchSubmissions = createAsyncThunk(
  "parent/fetchSubmissions",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getSubmissions(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch submissions"
      );
    }
  }
);

// Finance

/**
 * Loads fee structures.
 * Uses parentService.getFeeStructures.
 */
export const fetchFeeStructures = createAsyncThunk(
  "parent/fetchFeeStructures",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getFeeStructures(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch fee structures"
      );
    }
  }
);

/**
 * Loads fees.
 * Uses parentService.getFees.
 */
export const fetchFees = createAsyncThunk(
  "parent/fetchFees",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getFees(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch fees"
      );
    }
  }
);

//  Export fetchFeeSummary
export const fetchFeeSummary = createAsyncThunk(
  "parent/fetchFeeSummary",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getFees(params);
      const data = extractData(response);
      
      const total = data.reduce((sum, f) => sum + (Number(f.amount) || 0), 0);
      const paid = data.filter(f => f.status === "paid" || f.status === "Paid")
        .reduce((sum, f) => sum + (Number(f.amount) || 0), 0);
      const pending = data.filter(f => f.status === "pending" || f.status === "Pending")
        .reduce((sum, f) => sum + (Number(f.amount) || 0), 0);
      const overdue = data.filter(f => f.status === "overdue" || f.status === "Overdue")
        .reduce((sum, f) => sum + (Number(f.amount) || 0), 0);
      
      const summary = {
        total,
        paid,
        pending,
        overdue,
        percentage: total > 0 ? Math.round((paid / total) * 100) : 0,
      };
      
      
      return summary;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch fee summary"
      );
    }
  }
);

/**
 * Loads payments.
 * Uses parentService.getPayments.
 */
export const fetchPayments = createAsyncThunk(
  "parent/fetchPayments",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getPayments(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch payments"
      );
    }
  }
);

/**
 * Loads fee history.
 * Uses parentService.getFeeHistory.
 */
export const fetchFeeHistory = createAsyncThunk(
  "parent/fetchFeeHistory",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getFeeHistory(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch fee history"
      );
    }
  }
);

// Communication

/**
 * Loads messages.
 * Uses parentService.getMessages.
 */
export const fetchMessages = createAsyncThunk(
  "parent/fetchMessages",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getMessages(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch messages"
      );
    }
  }
);

/**
 * Sends message.
 * Uses parentService.sendMessage.
 */
export const sendMessage = createAsyncThunk(
  "parent/sendMessage",
  async (data, { rejectWithValue }) => {
    try {
      //  DO NOT send read-only fields like sender_name, receiver_name
      const cleanData = { ...data };
      delete cleanData.sender_name;
      delete cleanData.receiver_name;
      delete cleanData.created_at;
      delete cleanData.updated_at;
      
      const response = await parentService.sendMessage(cleanData);
      return extractSingle(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to send message"
      );
    }
  }
);

/**
 * Loads notifications.
 * Uses parentService.getNotifications.
 */
export const fetchNotifications = createAsyncThunk(
  "parent/fetchNotifications",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getNotifications(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch notifications"
      );
    }
  }
);

/**
 * Marks notification as read.
 * Uses parentService.markNotificationAsRead.
 */
export const markNotificationAsRead = createAsyncThunk(
  "parent/markNotificationAsRead",
  async (id, { rejectWithValue }) => {
    try {
      await parentService.markNotificationAsRead(id);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to mark notification as read"
      );
    }
  }
);

/**
 * Marks all notifications as read.
 * Uses parentService.markAllNotificationsAsRead.
 */
export const markAllNotificationsAsRead = createAsyncThunk(
  "parent/markAllNotificationsAsRead",
  async (_, { rejectWithValue }) => {
    try {
      const response = await parentService.markAllNotificationsAsRead();
      return extractSingle(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to mark all as read"
      );
    }
  }
);

// PTM

/**
 * Loads ptm.
 * Uses parentService.getPTM.
 */
export const fetchPTM = createAsyncThunk(
  "parent/fetchPTM",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getPTM(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch PTM"
      );
    }
  }
);

/**
 * Loads ptmmeetings.
 * Uses parentService.getPTMMeetings.
 */
export const fetchPTMMeetings = createAsyncThunk(
  "parent/fetchPTMMeetings",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getPTMMeetings(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch PTM meetings"
      );
    }
  }
);

/**
 * Loads ptmattendees.
 * Uses parentService.getPTMAttendees.
 */
export const fetchPTMAttendees = createAsyncThunk(
  "parent/fetchPTMAttendees",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getPTMAttendees(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch PTM attendees"
      );
    }
  }
);

/**
 * Updates ptmattendee.
 * Uses parentService.updatePTMAttendee.
 */
export const updatePTMAttendee = createAsyncThunk(
  "parent/updatePTMAttendee",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      //  DO NOT send read-only fields like parent_name, meeting_label
      const cleanData = { ...data };
      delete cleanData.parent_name;
      delete cleanData.meeting_label;
      delete cleanData.created_at;
      delete cleanData.updated_at;
      
      const response = await parentService.updatePTMAttendee(id, cleanData);
      return extractSingle(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to update PTM attendee"
      );
    }
  }
);

// Transport

/**
 * Loads buses.
 * Uses parentService.getBuses.
 */
export const fetchBuses = createAsyncThunk(
  "parent/fetchBuses",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getBuses(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch buses"
      );
    }
  }
);

/**
 * Loads routes.
 * Uses parentService.getRoutes.
 */
export const fetchRoutes = createAsyncThunk(
  "parent/fetchRoutes",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getRoutes(params);
      return extractData(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch routes"
      );
    }
  }
);

/**
 * Loads bus stops.
 * Uses parentService.getBusStops.
 */
export const fetchBusStops = createAsyncThunk(
  "parent/fetchBusStops",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getBusStops(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch bus stops"
      );
    }
  }
);

/**
 * Loads bus students.
 * Uses parentService.getBusStudents.
 */
export const fetchBusStudents = createAsyncThunk(
  "parent/fetchBusStudents",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getBusStudents(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch bus students"
      );
    }
  }
);

/**
 * Loads transport attendance.
 * Uses parentService.getTransportAttendance.
 */
export const fetchTransportAttendance = createAsyncThunk(
  "parent/fetchTransportAttendance",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getTransportAttendance(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch transport attendance"
      );
    }
  }
);

// Library

/**
 * Loads books.
 * Uses parentService.getBooks.
 */
export const fetchBooks = createAsyncThunk(
  "parent/fetchBooks",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getBooks(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch books"
      );
    }
  }
);

/**
 * Loads book issues.
 * Uses parentService.getBookIssues.
 */
export const fetchBookIssues = createAsyncThunk(
  "parent/fetchBookIssues",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getBookIssues(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch book issues"
      );
    }
  }
);

/**
 * Loads book issue history.
 * Uses parentService.getBookIssueHistory.
 */
export const fetchBookIssueHistory = createAsyncThunk(
  "parent/fetchBookIssueHistory",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getBookIssueHistory(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch book issue history"
      );
    }
  }
);

// Canteen

/**
 * Loads categories.
 * Uses parentService.getCategories.
 */
export const fetchCategories = createAsyncThunk(
  "parent/fetchCategories",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getCategories(params);
      return extractData(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch categories"
      );
    }
  }
);

/**
 * Loads menu items.
 * Uses parentService.getMenuItems.
 */
export const fetchMenuItems = createAsyncThunk(
  "parent/fetchMenuItems",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getMenuItems(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch menu items"
      );
    }
  }
);

/**
 * Loads orders.
 * Uses parentService.getOrders.
 */
export const fetchOrders = createAsyncThunk(
  "parent/fetchOrders",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getOrders(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch orders"
      );
    }
  }
);

// Security

/**
 * Loads visitors.
 * Uses parentService.getVisitors.
 */
export const fetchVisitors = createAsyncThunk(
  "parent/fetchVisitors",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getVisitors(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch visitors"
      );
    }
  }
);

/**
 * Loads access logs.
 * Uses parentService.getAccessLogs.
 */
export const fetchAccessLogs = createAsyncThunk(
  "parent/fetchAccessLogs",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getAccessLogs(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch access logs"
      );
    }
  }
);

/**
 * Loads entry exit logs.
 * Uses parentService.getEntryExitLogs.
 */
export const fetchEntryExitLogs = createAsyncThunk(
  "parent/fetchEntryExitLogs",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getEntryExitLogs(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch entry/exit logs"
      );
    }
  }
);

// Events

/**
 * Loads events.
 * Uses parentService.getEvents.
 */
export const fetchEvents = createAsyncThunk(
  "parent/fetchEvents",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getEvents(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch events"
      );
    }
  }
);

/**
 * Loads event participations.
 * Uses parentService.getEventParticipations.
 */
export const fetchEventParticipations = createAsyncThunk(
  "parent/fetchEventParticipations",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getEventParticipations(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch event participations"
      );
    }
  }
);

/**
 * Creates event participation.
 * Uses parentService.createEventParticipation.
 */
export const createEventParticipation = createAsyncThunk(
  "parent/createEventParticipation",
  async (data, { rejectWithValue }) => {
    try {
      //  DO NOT send read-only fields
      const cleanData = { ...data };
      delete cleanData.event_name;
      delete cleanData.student_name;
      delete cleanData.created_at;
      delete cleanData.updated_at;
      
      const response = await parentService.createEventParticipation(cleanData);
      return extractSingle(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to create event participation"
      );
    }
  }
);

// Documents

/**
 * Loads documents.
 * Uses parentService.getDocuments.
 */
export const fetchDocuments = createAsyncThunk(
  "parent/fetchDocuments",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getDocuments(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch documents"
      );
    }
  }
);

/**
 * Loads document types.
 * Uses parentService.getDocumentTypes.
 */
export const fetchDocumentTypes = createAsyncThunk(
  "parent/fetchDocumentTypes",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getDocumentTypes(params);
      return extractData(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch document types"
      );
    }
  }
);

// Analytics

/**
 * Loads predictions.
 * Uses parentService.getPredictions.
 */
export const fetchPredictions = createAsyncThunk(
  "parent/fetchPredictions",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getPredictions(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch predictions"
      );
    }
  }
);

/**
 * Loads recommendations.
 * Uses parentService.getRecommendations.
 */
export const fetchRecommendations = createAsyncThunk(
  "parent/fetchRecommendations",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getRecommendations(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch recommendations"
      );
    }
  }
);

/**
 * Loads student goals.
 * Uses parentService.getStudentGoals.
 */
export const fetchStudentGoals = createAsyncThunk(
  "parent/fetchStudentGoals",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getStudentGoals(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch student goals"
      );
    }
  }
);

/**
 * Loads student skills.
 * Uses parentService.getStudentSkills.
 */
export const fetchStudentSkills = createAsyncThunk(
  "parent/fetchStudentSkills",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getStudentSkills(params);
      const data = extractData(response);
      
      if (data.length > 0) {
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch student skills"
      );
    }
  }
);

/**
 * Loads skill mapping.
 * Uses parentService.getSkillMapping.
 */
export const fetchSkillMapping = createAsyncThunk(
  "parent/fetchSkillMapping",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getSkillMapping(params);
      return extractData(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch skill mapping"
      );
    }
  }
);

/**
 * Loads parent engagement.
 * Uses parentService.getParentEngagement.
 */
export const fetchParentEngagement = createAsyncThunk(
  "parent/fetchParentEngagement",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getParentEngagement(params);
      const data = extractSingle(response);
      
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch parent engagement"
      );
    }
  }
);

// Chat

/**
 * Loads chat sessions.
 * Uses parentService.getChatSessions.
 */
export const fetchChatSessions = createAsyncThunk(
  "parent/fetchChatSessions",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await parentService.getChatSessions(params);
      return extractData(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch chat sessions"
      );
    }
  }
);

/**
 * Creates chat session.
 * Uses parentService.createChatSession.
 */
export const createChatSession = createAsyncThunk(
  "parent/createChatSession",
  async (data, { rejectWithValue }) => {
    try {
      const response = await parentService.createChatSession(data);
      return extractSingle(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to create chat session"
      );
    }
  }
);

/**
 * Updates chat session.
 * Uses parentService.updateChatSession.
 */
export const updateChatSession = createAsyncThunk(
  "parent/updateChatSession",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await parentService.updateChatSession(id, data);
      return extractSingle(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to update chat session"
      );
    }
  }
);

/**
 * Deletes chat session.
 * Uses parentService.deleteChatSession.
 */
export const deleteChatSession = createAsyncThunk(
  "parent/deleteChatSession",
  async (id, { rejectWithValue }) => {
    try {
      await parentService.deleteChatSession(id);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to delete chat session"
      );
    }
  }
);

/**
 * Loads chat messages.
 * Uses parentService.getChatMessages.
 */
export const fetchChatMessages = createAsyncThunk(
  "parent/fetchChatMessages",
  async (params, { rejectWithValue }) => {
    try {
      const response = await parentService.getChatMessages(params);
      return extractData(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch chat messages"
      );
    }
  }
);

/**
 * Creates chat message.
 * Uses parentService.createChatMessage.
 */
export const createChatMessage = createAsyncThunk(
  "parent/createChatMessage",
  async (data, { rejectWithValue }) => {
    try {
      const response = await parentService.createChatMessage(data);
      return extractSingle(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to create chat message"
      );
    }
  }
);

// Dashboard

/**
 * Loads parent dashboard.
 * Uses parentService.getDashboard.
 */
export const fetchParentDashboard = createAsyncThunk(
  "parent/fetchParentDashboard",
  async (_, { rejectWithValue }) => {
    try {
      const response = await parentService.getDashboard();
      return extractSingle(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch dashboard"
      );
    }
  }
);