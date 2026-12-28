/**
 * Asynchronous Redux actions for the student feature.
 */


import { createAsyncThunk } from "@reduxjs/toolkit";
import studentService from "@/api/roles/student.api";
import paymentService from "@/api/finance.api";

// Helper: Extract data safely

/**
 * Helper that handles extract single.
 */
const extractSingle = (response) => response.data || response;

// API Endpoint Constants



// Profile

/**
 * Loads profile.
 * Uses studentService.getProfile.
 */
export const fetchProfile = createAsyncThunk(
  "student/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await studentService.getProfile();
      const data = extractSingle(response);
      
      
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch profile"
      );
    }
  }
);

//  Students cannot update profile - only password
export const updateProfile = createAsyncThunk(
  "student/updateProfile",
  async (data, { rejectWithValue }) => {
    try {
      // This will throw an error because students can't update profile
      const response = await studentService.updateProfile(data);
      return response;
    } catch (error) {
      console.error("❌ Update profile error:", error);
      return rejectWithValue(
        error.message || "Profile updates are managed by school administration"
      );
    }
  }
);

//  Change password
export const changePassword = createAsyncThunk(
  "student/changePassword",
  async (passwordData, { rejectWithValue }) => {
    try {
      const response = await studentService.changePassword(passwordData);
      return response;
    } catch (error) {
      console.error("❌ Change password error:", error);
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to change password"
      );
    }
  }
);

// Assignments

/**
 * Loads assignments.
 * Uses studentService.getAssignments.
 */
export const fetchAssignments = createAsyncThunk(
  "student/fetchAssignments",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getAssignments(params);
      
      let data = [];
      if (response?.results && Array.isArray(response.results)) {
        data = response.results;
      } else if (response && Array.isArray(response)) {
        data = response;
      }
      
      return data;
    } catch (error) {
      console.error("❌ fetchAssignments error:", error);
      return [];
    }
  }
);

/**
 * Loads submissions.
 * Uses studentService.getSubmissions.
 */
export const fetchSubmissions = createAsyncThunk(
  "student/fetchSubmissions",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getSubmissions(params);
      
      let data = [];
      if (response?.results && Array.isArray(response.results)) {
        data = response.results;
      } else if (response && Array.isArray(response)) {
        data = response;
      }
      
      return data;
    } catch (error) {
      console.error("❌ fetchSubmissions error:", error);
      return [];
    }
  }
);

/**
 * Submits assignment.
 * Uses studentService.submitAssignment.
 */
export const submitAssignment = createAsyncThunk(
  "student/submitAssignment",
  async (submissionData, { rejectWithValue, dispatch }) => {
    try {
      
      // Pass the data as-is to the service
      const response = await studentService.submitAssignment(submissionData);
      
      // Refresh data after successful submission
      await Promise.all([
        dispatch(fetchAssignments()),
        dispatch(fetchSubmissions()),
      ]);
      
      return response.data || response;
    } catch (error) {
      console.error("❌ submitAssignment error:", error);
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to submit assignment"
      );
    }
  }
);

/**
 * Updates submission.
 * Uses studentService.updateSubmission.
 */
export const updateSubmission = createAsyncThunk(
  "student/updateSubmission",
  async ({ id, submissionData }, { rejectWithValue, dispatch }) => {
    try {
      const response = await studentService.updateSubmission(id, submissionData);
      dispatch(fetchAssignments());
      dispatch(fetchSubmissions());
      return response.data || response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to update submission"
      );
    }
  }
);

/**
 * Deletes submission.
 * Uses studentService.deleteSubmission.
 */
export const deleteSubmission = createAsyncThunk(
  "student/deleteSubmission",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      await studentService.deleteSubmission(id);
      dispatch(fetchAssignments());
      dispatch(fetchSubmissions());
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to delete submission"
      );
    }
  }
);

// Attendance

/**
 * Loads attendance.
 * Uses studentService.getAttendance.
 */
export const fetchAttendance = createAsyncThunk(
  "student/fetchAttendance",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getAttendance(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch attendance"
      );
    }
  }
);

/**
 * Loads behavior logs.
 * Uses studentService.getBehaviorLogs.
 */
export const fetchBehaviorLogs = createAsyncThunk(
  "student/fetchBehaviorLogs",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getBehaviorLogs(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch behavior logs"
      );
    }
  }
);

// Report Card

/**
 * Loads report card.
 * Uses studentService.getReportCard.
 */
export const fetchReportCard = createAsyncThunk(
  "student/fetchReportCard",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getReportCard(params);
      return response.data || response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch report card"
      );
    }
  }
);

// Results

/**
 * Loads results.
 * Uses studentService.getResults.
 */
export const fetchResults = createAsyncThunk(
  "student/fetchResults",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getResults(params);
      const data = response?.results || [];
      return data;
    } catch (error) {
      console.error("❌ fetchResults error:", error);
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch results"
      );
    }
  }
);

// Grade Scale

/**
 * Loads grade scale.
 * Uses studentService.getGradeScale.
 */
export const fetchGradeScale = createAsyncThunk(
  "student/fetchGradeScale",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getGradeScale(params);
      const data = response?.results || [];
      return data;
    } catch (error) {
      console.error("❌ fetchGradeScale error:", error);
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch grade scale"
      );
    }
  }
);

// Exams

/**
 * Loads exams.
 * Uses studentService.getExams.
 */
export const fetchExams = createAsyncThunk(
  "student/fetchExams",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getExams(params);
      const data = response?.results || [];
      return data;
    } catch (error) {
      console.error("❌ fetchExams error:", error);
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch exams"
      );
    }
  }
);

// Timetable

/**
 * Loads timetable.
 * Uses studentService.getTimetable.
 */
export const fetchTimetable = createAsyncThunk(
  "student/fetchTimetable",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getTimetable(params);
      const data = response?.results || response || [];
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("❌ Fetch timetable error:", error);
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch timetable"
      );
    }
  }
);

// Finance

/**
 * Loads fees.
 * Uses studentService.getFees.
 */
export const fetchFees = createAsyncThunk(
  "student/fetchFees",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getFees(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch fees"
      );
    }
  }
);

/**
 * Loads payments.
 * Uses studentService.getPayments.
 */
export const fetchPayments = createAsyncThunk(
  "student/fetchPayments",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getPayments(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch payments"
      );
    }
  }
);

/**
 * Loads fee history.
 * Uses studentService.getFeeHistory.
 */
export const fetchFeeHistory = createAsyncThunk(
  "student/fetchFeeHistory",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getFeeHistory(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch fee history"
      );
    }
  }
);

/**
 * Creates payment intent.
 * Uses paymentService.createPaymentIntent.
 */
export const createPaymentIntent = createAsyncThunk(
  "student/createPaymentIntent",
  async (paymentData, { rejectWithValue }) => {
    try {
      const response = await paymentService.createPaymentIntent(paymentData);
      return response.data || response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to create payment intent"
      );
    }
  }
);

/**
 * Handles the confirm payment operation.
 * Uses paymentService.confirmPayment.
 */
export const confirmPayment = createAsyncThunk(
  "student/confirmPayment",
  async (data, { rejectWithValue, dispatch }) => {
    try {
      const response = await paymentService.confirmPayment(data);
      dispatch(fetchFees());
      dispatch(fetchPayments());
      return response.data || response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to confirm payment"
      );
    }
  }
);

// Events

/**
 * Loads events.
 * Uses studentService.getEvents.
 */
export const fetchEvents = createAsyncThunk(
  "student/fetchEvents",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getEvents(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch events"
      );
    }
  }
);

/**
 * Loads participations.
 * Uses studentService.getParticipations.
 */
export const fetchParticipations = createAsyncThunk(
  "student/fetchParticipations",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getParticipations(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch participations"
      );
    }
  }
);

/**
 * Handles the register for event operation.
 * Uses studentService.registerForEvent.
 */
export const registerForEvent = createAsyncThunk(
  "student/registerForEvent",
  async (data, { rejectWithValue, dispatch }) => {
    try {
      const response = await studentService.registerForEvent(data);
      dispatch(fetchParticipations());
      dispatch(fetchEvents());
      return response.data || response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to register for event"
      );
    }
  }
);

/**
 * Loads certificates.
 * Uses studentService.getCertificates.
 */
export const fetchCertificates = createAsyncThunk(
  "student/fetchCertificates",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getCertificates(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch certificates"
      );
    }
  }
);

// Transport

/**
 * Loads bus students.
 * Uses studentService.getBusStudents.
 */
export const fetchBusStudents = createAsyncThunk(
  "student/fetchBusStudents",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getBusStudents(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch bus students"
      );
    }
  }
);

/**
 * Loads transport attendance.
 * Uses studentService.getTransportAttendance.
 */
export const fetchTransportAttendance = createAsyncThunk(
  "student/fetchTransportAttendance",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getTransportAttendance(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch transport attendance"
      );
    }
  }
);

/**
 * Loads routes.
 * Uses studentService.getRoutes.
 */
export const fetchRoutes = createAsyncThunk(
  "student/fetchRoutes",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getRoutes(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch routes"
      );
    }
  }
);

// Library

/**
 * Loads book issues.
 * Uses studentService.getBookIssues.
 */
export const fetchBookIssues = createAsyncThunk(
  "student/fetchBookIssues",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getBookIssues(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch book issues"
      );
    }
  }
);

/**
 * Loads book issue history.
 * Uses studentService.getBookIssueHistory.
 */
export const fetchBookIssueHistory = createAsyncThunk(
  "student/fetchBookIssueHistory",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getBookIssueHistory(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch book issue history"
      );
    }
  }
);

// Canteen

/**
 * Loads menu items.
 * Uses studentService.getMenuItems.
 */
export const fetchMenuItems = createAsyncThunk(
  "student/fetchMenuItems",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getMenuItems(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch menu items"
      );
    }
  }
);

/**
 * Loads categories.
 * Uses studentService.getCategories.
 */
export const fetchCategories = createAsyncThunk(
  "student/fetchCategories",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getCategories(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch categories"
      );
    }
  }
);

/**
 * Creates order.
 * Uses studentService.createOrder.
 */
export const createOrder = createAsyncThunk(
  "student/createOrder",
  async (orderData, { rejectWithValue, dispatch }) => {
    try {
      const response = await studentService.createOrder(orderData);
      dispatch(fetchOrders());
      return response.data || response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to create order"
      );
    }
  }
);

/**
 * Loads orders.
 * Uses studentService.getOrders.
 */
export const fetchOrders = createAsyncThunk(
  "student/fetchOrders",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getOrders(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch orders"
      );
    }
  }
);

// Security

/**
 * Loads entry exit logs.
 * Uses studentService.getEntryExitLogs.
 */
export const fetchEntryExitLogs = createAsyncThunk(
  "student/fetchEntryExitLogs",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getEntryExitLogs(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch entry/exit logs"
      );
    }
  }
);

// Documents

/**
 * Loads documents.
 * Uses studentService.getDocuments.
 */
export const fetchDocuments = createAsyncThunk(
  "student/fetchDocuments",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getDocuments(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch documents"
      );
    }
  }
);

/**
 * Loads document types.
 * Uses studentService.getDocumentTypes.
 */
export const fetchDocumentTypes = createAsyncThunk(
  "student/fetchDocumentTypes",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getDocumentTypes(params);
      return response?.results || response || [];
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
 * Uses studentService.getPredictions.
 */
export const fetchPredictions = createAsyncThunk(
  "student/fetchPredictions",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getPredictions(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch predictions"
      );
    }
  }
);

/**
 * Loads recommendations.
 * Uses studentService.getRecommendations.
 */
export const fetchRecommendations = createAsyncThunk(
  "student/fetchRecommendations",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getRecommendations(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch recommendations"
      );
    }
  }
);

/**
 * Loads student goals.
 * Uses studentService.getStudentGoals.
 */
export const fetchStudentGoals = createAsyncThunk(
  "student/fetchStudentGoals",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getStudentGoals(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch student goals"
      );
    }
  }
);

/**
 * Loads student skills.
 * Uses studentService.getStudentSkills.
 */
export const fetchStudentSkills = createAsyncThunk(
  "student/fetchStudentSkills",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getStudentSkills(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch student skills"
      );
    }
  }
);

/**
 * Loads skill mapping.
 * Uses studentService.getSkillMapping.
 */
export const fetchSkillMapping = createAsyncThunk(
  "student/fetchSkillMapping",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getSkillMapping(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch skill mapping"
      );
    }
  }
);

// Complaints

/**
 * Loads complaints.
 * Uses studentService.getComplaints.
 */
export const fetchComplaints = createAsyncThunk(
  "student/fetchComplaints",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getComplaints(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch complaints"
      );
    }
  }
);

/**
 * Creates complaint.
 * Uses studentService.createComplaint.
 */
export const createComplaint = createAsyncThunk(
  "student/createComplaint",
  async (complaintData, { rejectWithValue, dispatch }) => {
    try {
      const response = await studentService.createComplaint(complaintData);
      dispatch(fetchComplaints());
      return response.data || response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to create complaint"
      );
    }
  }
);

/**
 * Updates complaint.
 * Uses studentService.updateComplaint.
 */
export const updateComplaint = createAsyncThunk(
  "student/updateComplaint",
  async ({ id, complaintData }, { rejectWithValue, dispatch }) => {
    try {
      const response = await studentService.updateComplaint(id, complaintData);
      dispatch(fetchComplaints());
      return response.data || response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to update complaint"
      );
    }
  }
);

// Notifications

/**
 * Loads notifications.
 * Uses studentService.getNotifications.
 */
export const fetchNotifications = createAsyncThunk(
  "student/fetchNotifications",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getNotifications(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch notifications"
      );
    }
  }
);

/**
 * Loads unread notifications.
 * Uses studentService.getUnreadNotifications.
 */
export const fetchUnreadNotifications = createAsyncThunk(
  "student/fetchUnreadNotifications",
  async (_, { rejectWithValue }) => {
    try {
      const count = await studentService.getUnreadNotifications();
      return count || 0;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch unread notifications"
      );
    }
  }
);

/**
 * Marks notification read.
 * Uses studentService.markNotificationRead.
 */
export const markNotificationRead = createAsyncThunk(
  "student/markNotificationRead",
  async (notificationId, { rejectWithValue, dispatch }) => {
    try {
      await studentService.markNotificationRead(notificationId);
      dispatch(fetchNotifications());
      dispatch(fetchUnreadNotifications());
      return notificationId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to mark notification as read"
      );
    }
  }
);

/**
 * Marks all notifications read.
 * Uses studentService.markAllNotificationsRead.
 */
export const markAllNotificationsRead = createAsyncThunk(
  "student/markAllNotificationsRead",
  async (_, { rejectWithValue, dispatch }) => {
    try {
      await studentService.markAllNotificationsRead();
      dispatch(fetchNotifications());
      dispatch(fetchUnreadNotifications());
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to mark all notifications as read"
      );
    }
  }
);

// AI Chat

/**
 * Loads chat sessions.
 * Uses studentService.getChatSessions.
 */
export const fetchChatSessions = createAsyncThunk(
  "student/fetchChatSessions",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await studentService.getChatSessions(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch chat sessions"
      );
    }
  }
);

/**
 * Loads chat messages.
 * Uses studentService.getChatMessages.
 */
export const fetchChatMessages = createAsyncThunk(
  "student/fetchChatMessages",
  async (params, { rejectWithValue }) => {
    try {
      const response = await studentService.getChatMessages(params);
      return response?.results || response || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch chat messages"
      );
    }
  }
);

/**
 * Creates chat session.
 * Uses studentService.createChatSession.
 */
export const createChatSession = createAsyncThunk(
  "student/createChatSession",
  async (sessionData, { rejectWithValue, dispatch }) => {
    try {
      const response = await studentService.createChatSession(sessionData);
      dispatch(fetchChatSessions());
      return response.data || response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to create chat session"
      );
    }
  }
);

/**
 * Sends chat message.
 * Uses studentService.sendChatMessage.
 */
export const sendChatMessage = createAsyncThunk(
  "student/sendChatMessage",
  async (messageData, { rejectWithValue, dispatch }) => {
    try {
      const response = await studentService.sendChatMessage(messageData);
      dispatch(fetchChatMessages({ session_id: messageData.session }));
      return response.data || response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to send chat message"
      );
    }
  }
);

/**
 * Deletes chat session.
 * Uses studentService.deleteChatSession.
 */
export const deleteChatSession = createAsyncThunk(
  "student/deleteChatSession",
  async (sessionId, { rejectWithValue, dispatch, getState }) => {
    try {
      await studentService.deleteChatSession(sessionId);
      dispatch(fetchChatSessions());
      
      const { student } = getState();
      if (student.activeSession === sessionId) {
        return { deletedId: sessionId, clearActive: true };
      }
      return { deletedId: sessionId, clearActive: false };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to delete chat session"
      );
    }
  }
);