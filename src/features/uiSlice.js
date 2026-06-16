import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Toast: { message, type: 'success' | 'error' | 'info' }
  toast: null,
  // ID of the note currently being edited in the modal (null = no modal open)
  editingNoteId: null,
  // Whether the "Add Note" modal is open
  isAddModalOpen: false,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showToast: (state, action) => {
      // payload: { message: string, type?: 'success' | 'error' | 'info' }
      state.toast = {
        message: action.payload.message,
        type: action.payload.type ?? 'success',
      };
    },
    clearToast: (state) => {
      state.toast = null;
    },
    openEditModal: (state, action) => {
      state.editingNoteId = action.payload; // note id
      state.isAddModalOpen = false;
    },
    closeEditModal: (state) => {
      state.editingNoteId = null;
    },
    openAddModal: (state) => {
      state.isAddModalOpen = true;
      state.editingNoteId = null;
    },
    closeAddModal: (state) => {
      state.isAddModalOpen = false;
    },
  },
});

export const {
  showToast,
  clearToast,
  openEditModal,
  closeEditModal,
  openAddModal,
  closeAddModal,
} = uiSlice.actions;

export default uiSlice.reducer;
