/**
 * Global Redux store.
 *
 * Combines the feature slices for authentication, each user role and the shared
 * features such as complaints, notifications, settings and chat.
 */

import { configureStore } from "@reduxjs/toolkit";

import authReducer from "@/store/auth/authSlice";

import adminEventReducer from "@/store/admin/adminEventSlice";
import adminComplaintReducer from "@/store/admin/adminComplaintSlice";
import adminReducer from "@/store/admin/adminSlice";
import academicsReducer from "@/store/admin/academicsSlice";
import adminNotificationReducer from "@/store/admin/adminNotificationSlice";

import studentReducer from "@/store/student/studentSlice";   
import parentReducer from "@/store/parent/parentSlice";     
import teacherReducer from "@/store/teacher/teacherSlice";

import complaintReducer from "@/store/common/complaintSlice";
import notificationReducer from "@/store/common/notificationSlice";
import settingsReducer from "@/store/common/settingSlice";

import chatReducer from "@/store/chat/chatSlice";

/** Each key below is the name under which components read that part of the state. */
const store = configureStore({
  reducer: {
    auth: authReducer,
    
    adminComplaint: adminComplaintReducer,
    admin: adminReducer,
    academics: academicsReducer,
    adminEvent: adminEventReducer,
    adminNotification: adminNotificationReducer,
    
    student: studentReducer,
    parent: parentReducer,
    teacher: teacherReducer,
    
    complaints: complaintReducer,
    notifications: notificationReducer,
    settings: settingsReducer,
    
    chat: chatReducer,
  },
});

export default store;
