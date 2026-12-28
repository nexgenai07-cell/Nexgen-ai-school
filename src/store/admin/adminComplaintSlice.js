/**
 * Redux slice that holds the admin complaint state and updates it as requests progress.
 */


import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  complaints: [],
  selectedComplaint: null,
  logs: [],
  selectedLog: null,
  behaviorLoading: false,
  behaviorError: null,
  loading: false,
  error: null,
  updating: false,
};

const admincomplaintSlice = createSlice({
  name: "complaints",
  initialState,
  reducers: {
    /**
     * Loads complaints start.
     *
     * @param state The state value used by this request.
     */
    fetchComplaintsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    /**
     * Loads complaints success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    fetchComplaintsSuccess: (state, action) => {
      state.loading = false;
      state.complaints = action.payload;
    },
    /**
     * Loads complaints failure.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    fetchComplaintsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    /**
     * Loads complaint detail start.
     *
     * @param state The state value used by this request.
     */
    fetchComplaintDetailStart: (state) => {
      state.loading = true;
    },
    /**
     * Loads complaint detail success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    fetchComplaintDetailSuccess: (state, action) => {
      state.loading = false;
      state.selectedComplaint = action.payload;
    },
    /**
     * Loads complaint detail failure.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    fetchComplaintDetailFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    /**
     * Updates complaint start.
     *
     * @param state The state value used by this request.
     */
    updateComplaintStart: (state) => {
      state.updating = true;
    },
    /**
     * Updates complaint success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    updateComplaintSuccess: (state, action) => {
      state.updating = false;
      const index = state.complaints.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) {
        state.complaints[index] = action.payload;
      }
      if (state.selectedComplaint?.id === action.payload.id) {
        state.selectedComplaint = action.payload;
      }
    },
    /**
     * Updates complaint failure.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    updateComplaintFailure: (state, action) => {
      state.updating = false;
      state.error = action.payload;
    },
     // Behavior Logs
    fetchBehaviorLogsStart: (state) => {
      state.behaviorLoading = true;
      state.behaviorError = null;
    },
    /**
     * Loads behavior logs success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    fetchBehaviorLogsSuccess: (state, action) => {
      state.behaviorLoading = false;
      state.behaviorLogs = action.payload;
    },
    /**
     * Loads behavior logs failure.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    fetchBehaviorLogsFailure: (state, action) => {
      state.behaviorLoading = false;
      state.behaviorError = action.payload;
    },
    /**
     * Loads behavior log detail start.
     *
     * @param state The state value used by this request.
     */
    fetchBehaviorLogDetailStart: (state) => {
      state.behaviorLoading = true;
    },
    /**
     * Loads behavior log detail success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    fetchBehaviorLogDetailSuccess: (state, action) => {
      state.behaviorLoading = false;
      state.selectedBehaviorLog = action.payload;
    },
    /**
     * Loads behavior log detail failure.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    fetchBehaviorLogDetailFailure: (state, action) => {
      state.behaviorLoading = false;
      state.behaviorError = action.payload;
    },
    /**
     * Clears selected behavior log.
     *
     * @param state The state value used by this request.
     */
    clearSelectedBehaviorLog: (state) => {
      state.selectedBehaviorLog = null;
    },
  },
});

export const {
  fetchComplaintsStart,
  fetchComplaintsSuccess,
  fetchComplaintsFailure,
  fetchComplaintDetailStart,
  fetchComplaintDetailSuccess,
  fetchComplaintDetailFailure,
  updateComplaintStart,
  updateComplaintSuccess,
  updateComplaintFailure,
  fetchBehaviorLogsStart,
  fetchBehaviorLogsSuccess,
  fetchBehaviorLogsFailure,
  fetchBehaviorLogDetailStart,
  fetchBehaviorLogDetailSuccess,
  fetchBehaviorLogDetailFailure,
  clearSelectedBehaviorLog,
} = admincomplaintSlice.actions;

export default admincomplaintSlice.reducer;