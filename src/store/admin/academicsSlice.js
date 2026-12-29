/**
 * Redux slice that holds the academics state and updates it as requests progress.
 */

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  classes: [],
  subjects: [],
  rooms: [],
  teachers: [],
  loading: false,
  updating: false,
  error: null,
   timetable: [],
  timetableLoading: false,
  timetableUpdating: false,
  timetableError: null,
  inventory: [],
  inventorySummary: null,
  inventoryLoading: false,
  inventoryUpdating: false,
};

const academicsSlice = createSlice({
  name: "academics",
  initialState,
  reducers: {
    /**
     * Sets academics loading.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    setAcademicsLoading: (state, action) => {
      state.loading = action.payload;
    },
    /**
     * Sets academics updating.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    setAcademicsUpdating: (state, action) => {
      state.updating = action.payload;
    },
    /**
     * Sets academics error.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    setAcademicsError: (state, action) => {
      state.error = action.payload;
    },

    // Classes
    fetchClassesSuccess: (state, action) => {
      state.loading = false;
      state.classes = action.payload;
    },
    /**
     * Adds class success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    addClassSuccess: (state, action) => {
      state.classes.push(action.payload);
    },
    /**
     * Updates class success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    updateClassSuccess: (state, action) => {
      const index = state.classes.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) state.classes[index] = action.payload;
    },
    /**
     * Deletes class success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    deleteClassSuccess: (state, action) => {
      state.classes = state.classes.filter((c) => c.id !== action.payload);
    },

    // Subjects
    fetchSubjectsSuccess: (state, action) => {
      state.loading = false;
      state.subjects = action.payload;
    },
    /**
     * Adds subject success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    addSubjectSuccess: (state, action) => {
      state.subjects.push(action.payload);
    },
    /**
     * Updates subject success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    updateSubjectSuccess: (state, action) => {
      const index = state.subjects.findIndex((s) => s.id === action.payload.id);
      if (index !== -1) state.subjects[index] = action.payload;
    },
    /**
     * Deletes subject success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    deleteSubjectSuccess: (state, action) => {
      state.subjects = state.subjects.filter((s) => s.id !== action.payload);
    },

    // Rooms
    fetchRoomsSuccess: (state, action) => {
      state.loading = false;
      state.rooms = action.payload;
    },
    /**
     * Adds room success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    addRoomSuccess: (state, action) => {
      state.rooms.push(action.payload);
    },
    /**
     * Updates room success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    updateRoomSuccess: (state, action) => {
      const index = state.rooms.findIndex((r) => r.id === action.payload.id);
      if (index !== -1) state.rooms[index] = action.payload;
    },
    /**
     * Deletes room success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    deleteRoomSuccess: (state, action) => {
      state.rooms = state.rooms.filter((r) => r.id !== action.payload);
    },

    // Teachers (Dropdown)
    fetchTeachersForDropdownSuccess: (state, action) => {
      state.teachers = action.payload;
    },
   // Timetable
    setTimetableLoading: (state, action) => {
      state.timetableLoading = action.payload;
    },
    /**
     * Sets timetable updating.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    setTimetableUpdating: (state, action) => {
      state.timetableUpdating = action.payload;
    },
    /**
     * Sets timetable error.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    setTimetableError: (state, action) => {
      state.timetableError = action.payload;
    },
    /**
     * Loads timetable success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    fetchTimetableSuccess: (state, action) => {
      state.timetableLoading = false;
      state.timetable = action.payload;
    },
    /**
     * Adds timetable success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    addTimetableSuccess: (state, action) => {
      state.timetable.push(action.payload);
    },
    /**
     * Updates timetable success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    updateTimetableSuccess: (state, action) => {
      const index = state.timetable.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) state.timetable[index] = action.payload;
    },
    /**
     * Deletes timetable success.
     *
     * @param state The state value used by this request.
     * @param action The action value used by this request.
     */
    deleteTimetableSuccess: (state, action) => {
      state.timetable = state.timetable.filter((t) => t.id !== action.payload);
    },
    // Inventory
setInventoryLoading: (state, action) => {
  state.inventoryLoading = action.payload;
},
/**
 * Sets inventory updating.
 */
setInventoryUpdating: (state, action) => {
  state.inventoryUpdating = action.payload;
},
/**
 * Sets inventory error.
 */
setInventoryError: (state, action) => {
  state.error = action.payload;
},
/**
 * Loads inventory success.
 */
fetchInventorySuccess: (state, action) => {
  state.inventoryLoading = false;
  state.inventory = action.payload;
},
/**
 * Loads inventory summary success.
 */
fetchInventorySummarySuccess: (state, action) => {
  state.inventorySummary = action.payload;
},
/**
 * Adds inventory success.
 */
addInventorySuccess: (state, action) => {
  state.inventory.push(action.payload);
},
/**
 * Updates inventory success.
 */
updateInventorySuccess: (state, action) => {
  const index = state.inventory.findIndex((i) => i.id === action.payload.id);
  if (index !== -1) state.inventory[index] = action.payload;
},
/**
 * Deletes inventory success.
 */
deleteInventorySuccess: (state, action) => {
  state.inventory = state.inventory.filter((i) => i.id !== action.payload);
},

  },
});


export const {
  setAcademicsLoading,
  setAcademicsUpdating,
  setAcademicsError,
  fetchClassesSuccess,
  addClassSuccess,
  updateClassSuccess,
  deleteClassSuccess,
  fetchSubjectsSuccess,
  addSubjectSuccess,
  updateSubjectSuccess,
  deleteSubjectSuccess,
  fetchRoomsSuccess,
  addRoomSuccess,
  updateRoomSuccess,
  deleteRoomSuccess,
  fetchTeachersForDropdownSuccess,
  setTimetableLoading,
  setTimetableUpdating,
  setTimetableError,
  fetchTimetableSuccess,
  addTimetableSuccess,
  updateTimetableSuccess,
  deleteTimetableSuccess,
  setInventoryLoading,
  setInventoryUpdating,
  setInventoryError,
  fetchInventorySuccess,
  fetchInventorySummarySuccess,
  addInventorySuccess,
  updateInventorySuccess,
  deleteInventorySuccess,
} = academicsSlice.actions;

export default academicsSlice.reducer;