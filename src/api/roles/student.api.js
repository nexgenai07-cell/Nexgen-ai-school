/**
 * API requests for the student feature.
 */


import api from "@/lib/axiosInstance";

const studentService = {
  // Profile
  
  /**
   * Loads profile.
   * Endpoint: GET /users/students/me/
   */
  getProfile: async () => {
    const response = await api.get("/users/students/me/");
    return response.data;
  },

  //  Students cannot update their profile directly
  // Profile updates must go through school administration
  // Only password changes are allowed
  updateProfile: async (profileData) => {
    // This will throw an error if called
    throw new Error('Profile updates are managed by school administration. Please contact your school office for any changes.');
  },

  // Password Change

  /**
   * Helper that handles change password.
   * Endpoint: POST /auth/change-password/
   */
  changePassword: async (passwordData) => {
    const response = await api.post("/auth/change-password/", passwordData);
    return response.data;
  },

  // Attendance

  /**
   * Loads attendance.
   * Endpoint: GET /attendance/attendance/
   */
  getAttendance: async (params = {}) => {
    const response = await api.get("/attendance/attendance/", { params });
    return response.data;
  },

  // Behavior Logs

  /**
   * Loads behavior logs.
   * Endpoint: GET /attendance/behavior-logs/
   */
  getBehaviorLogs: async (params = {}) => {
    const response = await api.get("/attendance/behavior-logs/", { params });
    return response.data;
  },

  // Report Card / Grades

  /**
   * Loads report card.
   * Endpoint: GET /exams/results/
   */
  getReportCard: async (params = {}) => {
    try {
      const response = await api.get("/exams/results/", { params });
      
      const results = response.data?.results || response.data || [];
      
      const grades = results.map((item) => ({
        id: item.id,
        subject_name: item.exam?.name || item.subject_name || "General",
        teacher_name: item.teacher?.name || item.teacher_name || "N/A",
        exam_type: item.exam?.exam_type || item.exam_type || "General",
        obtained_marks: item.marks_obtained || 0,
        total_marks: item.exam?.total_marks || item.total_marks || 100,
        exam_date: item.exam?.date || item.created_at || new Date().toISOString(),
      }));

      return {
        academic_year: "2025-2026",
        published_at: new Date().toISOString(),
        remarks: response.data?.remarks || "No remarks available.",
        grades: grades,
      };
    } catch (error) {
      console.error("Error fetching report card:", error);
      return {
        academic_year: "2025-2026",
        published_at: new Date().toISOString(),
        remarks: "No results available.",
        grades: [],
      };
    }
  },

  // Results

  /**
   * Loads results.
   * Endpoint: GET /exams/results/
   */
  getResults: async (params = {}) => {
    const response = await api.get("/exams/results/", { params });
    return response.data;
  },

  // Grade Scale

  /**
   * Loads grade scale.
   * Endpoint: GET /exams/grade-scale/
   */
  getGradeScale: async (params = {}) => {
    const response = await api.get("/exams/grade-scale/", { params });
    return response.data;
  },

  // Exams

  /**
   * Loads exams.
   * Endpoint: GET /exams/exams/
   */
  getExams: async (params = {}) => {
    const response = await api.get("/exams/exams/", { params });
    return response.data;
  },

  // Timetable

  /**
   * Loads timetable.
   * Endpoint: GET /academics/timetable/
   */
  getTimetable: async (params = {}) => {
    const response = await api.get("/academics/timetable/", { params });
    return response.data;
  },

  // Assignments

  /**
   * Loads assignments.
   * Endpoint: GET /assignments/assignments/
   */
  getAssignments: async (params = {}) => {
    try {
      const response = await api.get("/assignments/assignments/", { params });
      return response.data;
    } catch (error) {
      console.error("❌ getAssignments error:", error.message);
      return { results: [] };
    }
  },

  /**
   * Loads submissions.
   * Endpoint: GET /assignments/submissions/
   *
   * @param params The params value used by this request.
   */
  getSubmissions: async (params = {}) => {
    try {
      const response = await api.get("/assignments/submissions/", { params });
      return response.data;
    } catch (error) {
      console.error("❌ getSubmissions error:", error.message);
      return { results: [] };
    }
  },

  /**
   * Submits assignment.
   * Endpoint: POST /assignments/submissions/
   *
   * @param submissionData The submission data value used by this request.
   */
  submitAssignment: async (submissionData) => {
    // Check if we have a File object
    if (submissionData.file instanceof File) {
      const formData = new FormData();
      
      // Required fields
      formData.append('assignment', submissionData.assignment);
      formData.append('file', submissionData.file);
      
      // Optional fields
      if (submissionData.description) {
        formData.append('description', submissionData.description);
      }
      
      // Try adding student ID
      try {
        const authData = JSON.parse(localStorage.getItem('auth_data') || '{}');
        const studentId = authData.user_id || authData.id || localStorage.getItem('student_id');
        if (studentId) {
          formData.append('student', studentId);
        }
      } catch (e) {
        console.warn('Could not get student ID:', e);
      }
      
      try {
        const response = await api.post("/assignments/submissions/", formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        return response.data;
      } catch (error) {
        console.error('❌ Submit error details:', error.response?.data);
        console.error('❌ Submit error status:', error.response?.status);
        console.error('❌ Submit error headers:', error.response?.headers);
        throw error;
      }
    }
    
    // If no file, send as JSON
    const response = await api.post("/assignments/submissions/", submissionData);
    return response.data;
  },

  /**
   * Updates submission.
   * Endpoint: PATCH /assignments/submissions/{id}/
   *
   * @param id The id value used by this request.
   * @param submissionData The submission data value used by this request.
   */
  updateSubmission: async (id, submissionData) => {
    const response = await api.patch(`/assignments/submissions/${id}/`, submissionData);
    return response.data;
  },

  /**
   * Deletes submission.
   * Endpoint: DELETE /assignments/submissions/{id}/
   *
   * @param id The id value used by this request.
   */
  deleteSubmission: async (id) => {
    await api.delete(`/assignments/submissions/${id}/`);
  },

  // Finance

  /**
   * Loads fees.
   * Endpoint: GET /finance/fees/
   */
  getFees: async (params = {}) => {
    const response = await api.get("/finance/fees/", { params });
    return response.data;
  },

  /**
   * Loads payments.
   * Endpoint: GET /finance/payments/
   *
   * @param params The params value used by this request.
   */
  getPayments: async (params = {}) => {
    const response = await api.get("/finance/payments/", { params });
    return response.data;
  },

  /**
   * Loads fee history.
   * Endpoint: GET /finance/fee-history/
   *
   * @param params The params value used by this request.
   */
  getFeeHistory: async (params = {}) => {
    const response = await api.get("/finance/fee-history/", { params });
    return response.data;
  },

  // Events

  /**
   * Loads events.
   * Endpoint: GET /events/events/
   */
  getEvents: async (params = {}) => {
    const response = await api.get("/events/events/", { params });
    return response.data;
  },

  /**
   * Loads participations.
   * Endpoint: GET /events/event-participation/
   *
   * @param params The params value used by this request.
   */
  getParticipations: async (params = {}) => {
    const response = await api.get("/events/event-participation/", { params });
    return response.data;
  },

  /**
   * Handles the register for event operation.
   * Endpoint: POST /events/event-participation/
   *
   * @param data The data value used by this request.
   */
  registerForEvent: async (data) => {
    const response = await api.post("/events/event-participation/", data);
    return response.data;
  },

  /**
   * Loads certificates.
   * Endpoint: GET /events/certificates/
   *
   * @param params The params value used by this request.
   */
  getCertificates: async (params = {}) => {
    const response = await api.get("/events/certificates/", { params });
    return response.data;
  },

  // Transport

  /**
   * Loads bus students.
   * Endpoint: GET /transport/bus-students/
   */
  getBusStudents: async (params = {}) => {
    const response = await api.get("/transport/bus-students/", { params });
    return response.data;
  },

  /**
   * Loads transport attendance.
   * Endpoint: GET /transport/transport-attendance/
   *
   * @param params The params value used by this request.
   */
  getTransportAttendance: async (params = {}) => {
    const response = await api.get("/transport/transport-attendance/", { params });
    return response.data;
  },

  /**
   * Loads routes.
   * Endpoint: GET /transport/routes/
   *
   * @param params The params value used by this request.
   */
  getRoutes: async (params = {}) => {
    const response = await api.get("/transport/routes/", { params });
    return response.data;
  },

  // Library

  /**
   * Loads book issues.
   * Endpoint: GET /library/book-issues/
   */
  getBookIssues: async (params = {}) => {
    const response = await api.get("/library/book-issues/", { params });
    return response.data;
  },

  /**
   * Loads book issue history.
   * Endpoint: GET /library/book-issue-history/
   *
   * @param params The params value used by this request.
   */
  getBookIssueHistory: async (params = {}) => {
    const response = await api.get("/library/book-issue-history/", { params });
    return response.data;
  },

  // Canteen

  /**
   * Loads menu items.
   * Endpoint: GET /canteen/menu-items/
   */
  getMenuItems: async (params = {}) => {
    const response = await api.get("/canteen/menu-items/", { params });
    return response.data;
  },

  /**
   * Loads categories.
   * Endpoint: GET /canteen/categories/
   *
   * @param params The params value used by this request.
   */
  getCategories: async (params = {}) => {
    const response = await api.get("/canteen/categories/", { params });
    return response.data;
  },

  /**
   * Creates order.
   * Endpoint: POST /canteen/order-items/
   *
   * @param orderData The order data value used by this request.
   */
  createOrder: async (orderData) => {
    const response = await api.post("/canteen/order-items/", orderData);
    return response.data;
  },

  /**
   * Loads orders.
   * Endpoint: GET /canteen/order-items/
   *
   * @param params The params value used by this request.
   */
  getOrders: async (params = {}) => {
    const response = await api.get("/canteen/order-items/", { params });
    return response.data;
  },

  // Security

  /**
   * Loads entry exit logs.
   * Endpoint: GET /security/entry-exit-logs/
   */
  getEntryExitLogs: async (params = {}) => {
    const response = await api.get("/security/entry-exit-logs/", { params });
    return response.data;
  },

  // Documents

  /**
   * Loads documents.
   * Endpoint: GET /documents/documents/
   */
  getDocuments: async (params = {}) => {
    const response = await api.get("/documents/documents/", { params });
    return response.data;
  },

  /**
   * Loads document types.
   * Endpoint: GET /documents/document-types/
   *
   * @param params The params value used by this request.
   */
  getDocumentTypes: async (params = {}) => {
    const response = await api.get("/documents/document-types/", { params });
    return response.data;
  },

  // Analytics

  /**
   * Loads predictions.
   * Endpoint: GET /analytics/predictions/
   */
  getPredictions: async (params = {}) => {
    const response = await api.get("/analytics/predictions/", { params });
    return response.data;
  },

  /**
   * Loads recommendations.
   * Endpoint: GET /analytics/recommendations/
   *
   * @param params The params value used by this request.
   */
  getRecommendations: async (params = {}) => {
    const response = await api.get("/analytics/recommendations/", { params });
    return response.data;
  },

  /**
   * Loads student goals.
   * Endpoint: GET /analytics/student-goals/
   *
   * @param params The params value used by this request.
   */
  getStudentGoals: async (params = {}) => {
    const response = await api.get("/analytics/student-goals/", { params });
    return response.data;
  },

  /**
   * Loads student skills.
   * Endpoint: GET /analytics/student-skills/
   *
   * @param params The params value used by this request.
   */
  getStudentSkills: async (params = {}) => {
    const response = await api.get("/analytics/student-skills/", { params });
    return response.data;
  },

  /**
   * Loads skill mapping.
   * Endpoint: GET /analytics/skill-mapping/
   *
   * @param params The params value used by this request.
   */
  getSkillMapping: async (params = {}) => {
    const response = await api.get("/analytics/skill-mapping/", { params });
    return response.data;
  },

  // Complaints

  /**
   * Loads complaints.
   * Endpoint: GET /communication/messages/
   */
  getComplaints: async (params = {}) => {
    const response = await api.get("/communication/messages/", { params });
    return response.data;
  },

  /**
   * Creates complaint.
   * Endpoint: POST /communication/messages/
   *
   * @param complaintData The complaint data value used by this request.
   */
  createComplaint: async (complaintData) => {
    const response = await api.post("/communication/messages/", {
      subject: complaintData.complaint_type,
      message: complaintData.description,
      receiver: complaintData.against_user || 1,
      student: complaintData.student_id,
    });
    return response.data;
  },

  /**
   * Updates complaint.
   * Endpoint: PATCH /communication/messages/{id}/
   *
   * @param id The id value used by this request.
   * @param complaintData The complaint data value used by this request.
   */
  updateComplaint: async (id, complaintData) => {
    const response = await api.patch(`/communication/messages/${id}/`, complaintData);
    return response.data;
  },

  // Notifications

  /**
   * Loads notifications.
   * Endpoint: GET /communication/notifications/
   */
  getNotifications: async (params = {}) => {
    try {
      const response = await api.get("/communication/notifications/", { params });
      return response.data;
    } catch (error) {
      console.warn("Notifications not available:", error);
      return { results: [] };
    }
  },

  /**
   * Loads unread notifications.
   * Endpoint: GET /communication/notifications/?is_read=false
   */
  getUnreadNotifications: async () => {
    try {
      const response = await api.get("/communication/notifications/?is_read=false");
      return response.data?.results?.length || response.data?.length || 0;
    } catch {
      return 0;
    }
  },

  /**
   * Marks notification read.
   * Endpoint: PATCH /communication/notifications/{id}/
   *
   * @param id The id value used by this request.
   */
  markNotificationRead: async (id) => {
    const response = await api.patch(`/communication/notifications/${id}/`, { is_read: true });
    return response.data;
  },

  /**
   * Marks all notifications read.
   * Endpoint: GET /communication/notifications/?is_read=false, PATCH /communication/notifications/{n}/
   */
  markAllNotificationsRead: async () => {
    try {
      const notifications = await api.get("/communication/notifications/?is_read=false");
      const items = notifications.data?.results || notifications.data || [];
      const promises = items.map(n => 
        api.patch(`/communication/notifications/${n.id}/`, { is_read: true })
      );
      await Promise.all(promises);
      return { success: true };
    } catch {
      return { success: false };
    }
  },

  // AI Chat

  /**
   * Loads chat sessions.
   * Endpoint: GET /chat/sessions/
   */
  getChatSessions: async (params = {}) => {
    try {
      const response = await api.get("/chat/sessions/", { params });
      return response.data;
    } catch {
      return { results: [] };
    }
  },

  /**
   * Creates chat session.
   * Endpoint: POST /chat/sessions/
   *
   * @param sessionData The session data value used by this request.
   */
  createChatSession: async (sessionData) => {
    try {
      const response = await api.post("/chat/sessions/", sessionData);
      return response.data;
    } catch {
      return {
        id: Date.now(),
        title: sessionData.title ?? "New Chat",
        role: "student",
        bot_type: sessionData.bot_type ?? "general",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
    }
  },

  /**
   * Deletes chat session.
   * Endpoint: DELETE /chat/sessions/{sessionId}/
   *
   * @param sessionId The session id value used by this request.
   */
  deleteChatSession: async (sessionId) => {
    try {
      await api.delete(`/chat/sessions/${sessionId}/`);
      return { success: true, sessionId };
    } catch {
      return { success: true, sessionId };
    }
  },

  /**
   * Loads chat messages.
   * Endpoint: GET /chat/messages/
   *
   * @param params The params value used by this request.
   */
  getChatMessages: async (params = {}) => {
    try {
      const response = await api.get("/chat/messages/", { params });
      return response.data;
    } catch {
      return { results: [] };
    }
  },

  /**
   * Sends chat message.
   * Endpoint: POST /chat/messages/
   *
   * @param messageData The message data value used by this request.
   */
  sendChatMessage: async (messageData) => {
    try {
      const response = await api.post("/chat/messages/", messageData);
      return response.data;
    } catch {
      return {
        id: Date.now(),
        session: messageData.session,
        content: messageData.content,
        role: messageData.role || "user",
        created_at: new Date().toISOString(),
      };
    }
  },
};

export default studentService;