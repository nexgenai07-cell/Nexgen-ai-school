/**
 * Asynchronous Redux actions for the admin notification feature.
 */


import { createAsyncThunk } from '@reduxjs/toolkit';
import * as adminEndpoints from "@/api/admin.api";

// Fetch notifications
export const fetchNotifications = createAsyncThunk(
    'adminNotification/fetchNotifications',
    async (_, { rejectWithValue }) => {
        try {
            const response = await adminEndpoints.fetchNotifications();
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

// Fetch unread count
export const fetchUnreadCount = createAsyncThunk(
    'adminNotification/fetchUnreadCount',
    async (_, { rejectWithValue }) => {
        try {
            const response = await adminEndpoints.fetchNotificationsUnreadCount();
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

// Mark notification as read
export const markNotificationRead = createAsyncThunk(
    'adminNotification/markRead',
    async (id, { rejectWithValue }) => {
        try {
            const response = await adminEndpoints.replaceNotificationsByIdRead(id);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

// Mark all notifications as read
export const markAllNotificationsRead = createAsyncThunk(
    'adminNotification/markAllRead',
    async (_, { rejectWithValue }) => {
        try {
            const response = await adminEndpoints.replaceNotificationsReadAll();
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

// Send notification
export const sendNotification = createAsyncThunk(
    'adminNotification/send',
    async (data, { rejectWithValue }) => {
        try {
            const response = await adminEndpoints.createNotifications(data);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);