/**
 * Redux slice that holds the complaint state and updates it as requests progress.
 */


import { createSlice } from "@reduxjs/toolkit";
import {
  fetchComplaints,
  fetchComplaintById,
  createComplaint,
} from "./complaintThunks";

const initialState = {
  complaints: [],
  selectedComplaint: null,
  loading: false,
  error: null,
};

const complaintSlice = createSlice({
  name: "complaints",
  initialState,
  reducers: {
    /**
     * Clears selected complaint.
     *
     * @param state The state value used by this request.
     */
    clearSelectedComplaint: (state) => {
      state.selectedComplaint = null;
    },

    /**
     * Clears complaint error.
     *
     * @param state The state value used by this request.
     */
    clearComplaintError: (state) => {
      state.error = null;
    },
  },

  /**
   * Handles the extra reducers operation.
   *
   * @param builder The builder value used by this request.
   */
  extraReducers: (builder) => {
    builder

      // Fetch Complaints
      .addCase(fetchComplaints.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchComplaints.fulfilled, (state, action) => {
        state.loading = false;
        state.complaints = action.payload;
      })
      .addCase(fetchComplaints.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Complaint By Id
      .addCase(fetchComplaintById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchComplaintById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedComplaint = action.payload;
      })
      .addCase(fetchComplaintById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create Complaint
      .addCase(createComplaint.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createComplaint.fulfilled, (state, action) => {
        state.loading = false;

        // Add newly created complaint at the top
        state.complaints.unshift(action.payload);
      })
      .addCase(createComplaint.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  clearSelectedComplaint,
  clearComplaintError,
} = complaintSlice.actions;

export default complaintSlice.reducer;