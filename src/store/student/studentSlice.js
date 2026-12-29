/**
 * Redux slice that holds the student state and updates it as requests progress.
 */


import { createSlice } from "@reduxjs/toolkit";
import * as studentThunks from "./studentThunks";

const initialState = {
  dashboard: {
    attendancePercentage: 0,
    pendingAssignments: 0,
    feeDue: 0,
    unreadNotifications: 0,
  },
  profile: null,
  attendance: [],
  behaviorLogs: [],
  reportCard: null,
  results: [],
  gradeScale: [],
  exams: [],
  assignments: [],
  submissions: [],
  fees: [],
  payments: [],
  feeHistory: [],
  selectedFee: null,
  paymentIntent: null,
  timetable: [],
  events: [],
  participations: [],
  certificates: [],
  complaints: [],
  notifications: [],
  unreadCount: 0,
  busStudents: [],
  transportAttendance: [],
  routes: [],
  bookIssues: [],
  bookIssueHistory: [],
  menuItems: [],
  orders: [],
  categories: [],
  entryExitLogs: [],
  documents: [],
  documentTypes: [],
  predictions: [],
  recommendations: [],
  studentGoals: [],
  studentSkills: [],
  skillMapping: [],
  chatSessions: [],
  activeSession: null,
  chatMessages: [],
  loading: false,
  submitting: false,
  error: null,
  successMessage: null,
  //  Track profile update attempt
  profileUpdateAttempted: false,
};

const studentSlice = createSlice({
  name: "student",
  initialState,

  reducers: {
    /**
     * Sets selected fee.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    setSelectedFee(state, action) {
      state.selectedFee = action.payload;
    },
    /**
     * Clears selected fee.
     *
     * @param state The state value used by this request.
     */
    clearSelectedFee(state) {
      state.selectedFee = null;
    },
    /**
     * Sets active session.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    setActiveSession(state, action) {
      state.activeSession = action.payload;
    },
    /**
     * Handles the append message operation.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    appendMessage(state, action) {
      state.chatMessages.push(action.payload);
    },
    /**
     * Clears chat messages.
     *
     * @param state The state value used by this request.
     */
    clearChatMessages(state) {
      state.chatMessages = [];
    },
    /**
     * Clears payment intent.
     *
     * @param state The state value used by this request.
     */
    clearPaymentIntent(state) {
      state.paymentIntent = null;
    },
    /**
     * Clears student state.
     */
    clearStudentState() {
      return initialState;
    },
    /**
     * Clears student error.
     *
     * @param state The state value used by this request.
     */
    clearStudentError(state) {
      state.error = null;
    },
    /**
     * Clears success message.
     *
     * @param state The state value used by this request.
     */
    clearSuccessMessage(state) {
      state.successMessage = null;
    },
    /**
     * Updates dashboard.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    updateDashboard(state, action) {
      state.dashboard = { ...state.dashboard, ...action.payload };
    },
    //  Reset profile update flag
    resetProfileUpdateAttempt(state) {
      state.profileUpdateAttempted = false;
    },
  },

  /**
   * Handles the extra reducers operation.
   *
   * @param builder The builder value used by this request.
   */
  extraReducers: (builder) => {
    builder
      // Profile
      .addCase(studentThunks.fetchProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(studentThunks.fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(studentThunks.fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch profile";
      })
      //  Profile update now shows a message instead of updating
      .addCase(studentThunks.updateProfile.pending, (state) => {
        state.submitting = true;
        state.error = null;
      })
      .addCase(studentThunks.updateProfile.fulfilled, (state, action) => {
        state.submitting = false;
        state.profile = { ...state.profile, ...action.payload };
        state.successMessage = "Profile updated successfully.";
      })
      .addCase(studentThunks.updateProfile.rejected, (state, action) => {
        state.submitting = false;
        // Show a user-friendly message
        state.error = "Profile updates are managed by school administration. Please contact your school office for any changes.";
        state.profileUpdateAttempted = true;
      })
      //  Password change
      .addCase(studentThunks.changePassword.pending, (state) => {
        state.submitting = true;
        state.error = null;
      })
      .addCase(studentThunks.changePassword.fulfilled, (state) => {
        state.submitting = false;
        state.successMessage = "Password changed successfully!";
      })
      .addCase(studentThunks.changePassword.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload || "Failed to change password";
      })

      // Attendance
      .addCase(studentThunks.fetchAttendance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(studentThunks.fetchAttendance.fulfilled, (state, action) => {
        state.loading = false;
        state.attendance = action.payload;
        const total = action.payload.length;
        const present = action.payload.filter(a => a.status?.toLowerCase() === "present").length;
        state.dashboard.attendancePercentage = total > 0 ? Math.round((present / total) * 100) : 0;
      })
      .addCase(studentThunks.fetchAttendance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch attendance";
      })
      .addCase(studentThunks.fetchBehaviorLogs.fulfilled, (state, action) => {
        state.behaviorLogs = action.payload;
      })

      // Report Card
      .addCase(studentThunks.fetchReportCard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(studentThunks.fetchReportCard.fulfilled, (state, action) => {
        state.loading = false;
        state.reportCard = action.payload;
      })
      .addCase(studentThunks.fetchReportCard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch report card";
      })

      // Results
      .addCase(studentThunks.fetchResults.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(studentThunks.fetchResults.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload;
      })
      .addCase(studentThunks.fetchResults.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch results";
      })

      // Grade Scale
      .addCase(studentThunks.fetchGradeScale.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(studentThunks.fetchGradeScale.fulfilled, (state, action) => {
        state.loading = false;
        state.gradeScale = action.payload;
      })
      .addCase(studentThunks.fetchGradeScale.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch grade scale";
      })

      // Exams
      .addCase(studentThunks.fetchExams.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(studentThunks.fetchExams.fulfilled, (state, action) => {
        state.loading = false;
        state.exams = action.payload;
      })
      .addCase(studentThunks.fetchExams.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch exams";
        state.exams = [];
      })

      // Timetable
      .addCase(studentThunks.fetchTimetable.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(studentThunks.fetchTimetable.fulfilled, (state, action) => {
        state.loading = false;
        state.timetable = action.payload || [];
      })
      .addCase(studentThunks.fetchTimetable.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch timetable";
      })

      // Assignments
      .addCase(studentThunks.fetchAssignments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(studentThunks.fetchAssignments.fulfilled, (state, action) => {
        state.loading = false;
        const data = Array.isArray(action.payload) ? action.payload : [];
        state.assignments = data;
        state.dashboard.pendingAssignments = data.filter(
          a => a.status === "pending" || a.status === "assigned" || a.status === "active"
        ).length;
      })
      .addCase(studentThunks.fetchAssignments.rejected, (state) => {
        state.loading = false;
        state.error = null;
        state.assignments = [];
      })

      // Submissions
      .addCase(studentThunks.fetchSubmissions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(studentThunks.fetchSubmissions.fulfilled, (state, action) => {
        state.loading = false;
        const data = Array.isArray(action.payload) ? action.payload : [];
        state.submissions = data;
      })
      .addCase(studentThunks.fetchSubmissions.rejected, (state) => {
        state.loading = false;
        state.error = null;
        state.submissions = [];
      })

      // Submit Assignment
      .addCase(studentThunks.submitAssignment.pending, (state) => {
        state.submitting = true;
        state.error = null;
      })
      .addCase(studentThunks.submitAssignment.fulfilled, (state) => {
        state.submitting = false;
        state.successMessage = "Assignment submitted successfully!";
      })
      .addCase(studentThunks.submitAssignment.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload || "Failed to submit assignment";
      })

      .addCase(studentThunks.deleteSubmission.fulfilled, (state, action) => {
        state.submissions = state.submissions.filter(
          (submission) => submission.id !== action.payload
        );
        state.successMessage = "Submission deleted successfully.";
      })
      .addCase(studentThunks.updateSubmission.fulfilled, (state) => {
        state.successMessage = "Submission updated successfully.";
      })

      // Finance
      .addCase(studentThunks.fetchFees.fulfilled, (state, action) => {
        state.fees = action.payload || [];
        const pendingFees = (action.payload || []).filter(f => f.status === "pending" || f.status === "overdue");
        state.dashboard.feeDue = pendingFees.reduce((sum, f) => sum + (Number(f.amount) || 0), 0);
      })
      .addCase(studentThunks.fetchPayments.fulfilled, (state, action) => {
        state.payments = action.payload || [];
      })
      .addCase(studentThunks.fetchFeeHistory.fulfilled, (state, action) => {
        state.feeHistory = action.payload || [];
      })
      .addCase(studentThunks.createPaymentIntent.fulfilled, (state, action) => {
        state.paymentIntent = action.payload;
        state.successMessage = "Payment initialized successfully.";
      })

      // Events
      .addCase(studentThunks.fetchEvents.fulfilled, (state, action) => {
        state.events = action.payload || [];
      })
      .addCase(studentThunks.fetchParticipations.fulfilled, (state, action) => {
        state.participations = action.payload || [];
      })
      .addCase(studentThunks.registerForEvent.fulfilled, (state, action) => {
        if (action.payload) {
          state.participations.push(action.payload);
        }
        state.successMessage = "Successfully registered for the event.";
      })
      .addCase(studentThunks.fetchCertificates.fulfilled, (state, action) => {
        state.certificates = action.payload || [];
      })

      // Transport
      .addCase(studentThunks.fetchBusStudents.fulfilled, (state, action) => {
        state.busStudents = action.payload || [];
      })
      .addCase(studentThunks.fetchTransportAttendance.fulfilled, (state, action) => {
        state.transportAttendance = action.payload || [];
      })
      .addCase(studentThunks.fetchRoutes.fulfilled, (state, action) => {
        state.routes = action.payload || [];
      })

      // Library
      .addCase(studentThunks.fetchBookIssues.fulfilled, (state, action) => {
        state.bookIssues = action.payload || [];
      })
      .addCase(studentThunks.fetchBookIssueHistory.fulfilled, (state, action) => {
        state.bookIssueHistory = action.payload || [];
      })

      // Canteen
      .addCase(studentThunks.fetchMenuItems.fulfilled, (state, action) => {
        state.menuItems = action.payload || [];
      })
      .addCase(studentThunks.fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload || [];
      })
      .addCase(studentThunks.fetchOrders.fulfilled, (state, action) => {
        state.orders = action.payload || [];
      })
      .addCase(studentThunks.createOrder.fulfilled, (state, action) => {
        if (action.payload) {
          state.orders.push(action.payload);
        }
        state.successMessage = "Order placed successfully.";
      })

      // Security
      .addCase(studentThunks.fetchEntryExitLogs.fulfilled, (state, action) => {
        state.entryExitLogs = action.payload || [];
      })

      // Documents
      .addCase(studentThunks.fetchDocuments.fulfilled, (state, action) => {
        state.documents = action.payload || [];
      })
      .addCase(studentThunks.fetchDocumentTypes.fulfilled, (state, action) => {
        state.documentTypes = action.payload || [];
      })

      // Analytics
      .addCase(studentThunks.fetchPredictions.fulfilled, (state, action) => {
        state.predictions = action.payload || [];
      })
      .addCase(studentThunks.fetchRecommendations.fulfilled, (state, action) => {
        state.recommendations = action.payload || [];
      })
      .addCase(studentThunks.fetchStudentGoals.fulfilled, (state, action) => {
        state.studentGoals = action.payload || [];
      })
      .addCase(studentThunks.fetchStudentSkills.fulfilled, (state, action) => {
        state.studentSkills = action.payload || [];
      })
      .addCase(studentThunks.fetchSkillMapping.fulfilled, (state, action) => {
        state.skillMapping = action.payload || [];
      })

      // Complaints
      .addCase(studentThunks.fetchComplaints.fulfilled, (state, action) => {
        state.complaints = action.payload || [];
      })
      .addCase(studentThunks.createComplaint.fulfilled, (state, action) => {
        if (action.payload) {
          state.complaints.push(action.payload);
        }
        state.successMessage = "Complaint submitted successfully.";
      })
      .addCase(studentThunks.updateComplaint.fulfilled, (state, action) => {
        if (action.payload) {
          const index = state.complaints.findIndex(c => c.id === action.payload.id);
          if (index !== -1) {
            state.complaints[index] = action.payload;
          }
        }
        state.successMessage = "Complaint updated successfully.";
      })

      // Notifications
      .addCase(studentThunks.fetchNotifications.fulfilled, (state, action) => {
        state.notifications = action.payload || [];
        state.dashboard.unreadNotifications = (action.payload || []).filter(n => !n.is_read).length;
      })
      .addCase(studentThunks.fetchUnreadNotifications.fulfilled, (state, action) => {
        state.unreadCount = action.payload || 0;
        state.dashboard.unreadNotifications = action.payload || 0;
      })
      .addCase(studentThunks.markNotificationRead.fulfilled, (state, action) => {
        const notification = state.notifications.find(
          (item) => item.id === action.payload
        );
        if (notification && !notification.is_read) {
          notification.is_read = true;
          state.unreadCount = Math.max(0, state.unreadCount - 1);
          state.dashboard.unreadNotifications = state.unreadCount;
        }
        state.successMessage = "Notification marked as read.";
      })
      .addCase(studentThunks.markAllNotificationsRead.fulfilled, (state) => {
        state.notifications = state.notifications.map((item) => ({
          ...item,
          is_read: true,
        }));
        state.unreadCount = 0;
        state.dashboard.unreadNotifications = 0;
        state.successMessage = "All notifications marked as read.";
      })

      // AI Chat
      .addCase(studentThunks.fetchChatSessions.fulfilled, (state, action) => {
        state.chatSessions = action.payload || [];
      })
      .addCase(studentThunks.fetchChatMessages.fulfilled, (state, action) => {
        state.chatMessages = action.payload || [];
      })
      .addCase(studentThunks.createChatSession.fulfilled, (state, action) => {
        if (action.payload) {
          state.chatSessions.push(action.payload);
          state.activeSession = action.payload.id;
        }
        state.successMessage = "Chat session created successfully.";
      })
      .addCase(studentThunks.sendChatMessage.fulfilled, (state, action) => {
        if (action.payload) {
          state.chatMessages.push(action.payload);
        }
      })
      .addCase(studentThunks.deleteChatSession.fulfilled, (state, action) => {
        const { deletedId, clearActive } = action.payload;
        state.chatSessions = state.chatSessions.filter(s => s.id !== deletedId);
        if (clearActive) {
          state.activeSession = null;
          state.chatMessages = [];
        }
        state.successMessage = "Chat session deleted successfully.";
      });
  },
});

export const {
  setSelectedFee,
  clearSelectedFee,
  setActiveSession,
  appendMessage,
  clearChatMessages,
  clearPaymentIntent,
  clearStudentState,
  clearStudentError,
  clearSuccessMessage,
  updateDashboard,
  resetProfileUpdateAttempt,
} = studentSlice.actions;

// Export Selectors

/**
 * Selects student profile.
 */
export const selectStudentProfile = (state) => state.student.profile;
/**
 * Selects student dashboard.
 */
export const selectStudentDashboard = (state) => state.student.dashboard;
/**
 * Selects student attendance.
 */
export const selectStudentAttendance = (state) => state.student.attendance;
/**
 * Selects student behavior logs.
 */
export const selectStudentBehaviorLogs = (state) => state.student.behaviorLogs;
/**
 * Selects student report card.
 */
export const selectStudentReportCard = (state) => state.student.reportCard;
/**
 * Selects student results.
 */
export const selectStudentResults = (state) => state.student.results;
/**
 * Selects student grade scale.
 */
export const selectStudentGradeScale = (state) => state.student.gradeScale;
/**
 * Selects student exams.
 */
export const selectStudentExams = (state) => state.student.exams;
/**
 * Selects student timetable.
 */
export const selectStudentTimetable = (state) => state.student.timetable;
/**
 * Selects student assignments.
 */
export const selectStudentAssignments = (state) => state.student.assignments;
/**
 * Selects student submissions.
 */
export const selectStudentSubmissions = (state) => state.student.submissions;
/**
 * Selects pending assignments.
 */
export const selectPendingAssignments = (state) => state.student.dashboard.pendingAssignments;
/**
 * Selects student fees.
 */
export const selectStudentFees = (state) => state.student.fees;
/**
 * Selects student payments.
 */
export const selectStudentPayments = (state) => state.student.payments;
/**
 * Selects student fee history.
 */
export const selectStudentFeeHistory = (state) => state.student.feeHistory;
/**
 * Selects student selected fee.
 */
export const selectStudentSelectedFee = (state) => state.student.selectedFee;
/**
 * Selects student payment intent.
 */
export const selectStudentPaymentIntent = (state) => state.student.paymentIntent;
/**
 * Selects fee due.
 */
export const selectFeeDue = (state) => state.student.dashboard.feeDue;
/**
 * Selects student events.
 */
export const selectStudentEvents = (state) => state.student.events;
/**
 * Selects student participations.
 */
export const selectStudentParticipations = (state) => state.student.participations;
/**
 * Selects student certificates.
 */
export const selectStudentCertificates = (state) => state.student.certificates;
/**
 * Selects student bus students.
 */
export const selectStudentBusStudents = (state) => state.student.busStudents;
/**
 * Selects student transport attendance.
 */
export const selectStudentTransportAttendance = (state) => state.student.transportAttendance;
/**
 * Selects student routes.
 */
export const selectStudentRoutes = (state) => state.student.routes;
/**
 * Selects student book issues.
 */
export const selectStudentBookIssues = (state) => state.student.bookIssues;
/**
 * Selects student book issue history.
 */
export const selectStudentBookIssueHistory = (state) => state.student.bookIssueHistory;
/**
 * Selects student menu items.
 */
export const selectStudentMenuItems = (state) => state.student.menuItems;
/**
 * Selects student orders.
 */
export const selectStudentOrders = (state) => state.student.orders;
/**
 * Selects student categories.
 */
export const selectStudentCategories = (state) => state.student.categories;
/**
 * Selects student entry exit logs.
 */
export const selectStudentEntryExitLogs = (state) => state.student.entryExitLogs;
/**
 * Selects student documents.
 */
export const selectStudentDocuments = (state) => state.student.documents;
/**
 * Selects student document types.
 */
export const selectStudentDocumentTypes = (state) => state.student.documentTypes;
/**
 * Selects student predictions.
 */
export const selectStudentPredictions = (state) => state.student.predictions;
/**
 * Selects student recommendations.
 */
export const selectStudentRecommendations = (state) => state.student.recommendations;
/**
 * Selects student goals.
 */
export const selectStudentGoals = (state) => state.student.studentGoals;
/**
 * Selects student skills.
 */
export const selectStudentSkills = (state) => state.student.studentSkills;
/**
 * Selects student skill mapping.
 */
export const selectStudentSkillMapping = (state) => state.student.skillMapping;
/**
 * Selects student complaints.
 */
export const selectStudentComplaints = (state) => state.student.complaints;
/**
 * Selects student notifications.
 */
export const selectStudentNotifications = (state) => state.student.notifications;
/**
 * Selects student unread count.
 */
export const selectStudentUnreadCount = (state) => state.student.unreadCount;
/**
 * Selects student chat sessions.
 */
export const selectStudentChatSessions = (state) => state.student.chatSessions;
/**
 * Selects student chat messages.
 */
export const selectStudentChatMessages = (state) => state.student.chatMessages;
/**
 * Selects student active session.
 */
export const selectStudentActiveSession = (state) => state.student.activeSession;
/**
 * Selects student loading.
 */
export const selectStudentLoading = (state) => state.student.loading;
/**
 * Selects student submitting.
 */
export const selectStudentSubmitting = (state) => state.student.submitting;
/**
 * Selects student error.
 */
export const selectStudentError = (state) => state.student.error;
/**
 * Selects student success message.
 */
export const selectStudentSuccessMessage = (state) => state.student.successMessage;
/**
 * Selects profile update attempted.
 */
export const selectProfileUpdateAttempted = (state) => state.student.profileUpdateAttempted;

export default studentSlice.reducer;