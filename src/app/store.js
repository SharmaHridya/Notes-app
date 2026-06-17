import { configureStore } from '@reduxjs/toolkit';
import notesReducer from '../features/notesSlice';
import filtersReducer from '../features/filtersSlice';
import uiReducer from '../features/uiSlice';

// ─── localStorage persistence middleware ───────────────────────────────────────
// Saves notes and filters to localStorage on every state change.
// UI state (toasts, modals) is intentionally NOT persisted.
const localStorageMiddleware = (storeApi) => (next) => (action) => {
    const result = next(action);
    const state = storeApi.getState();

    try {
        // Persist notes (present array only — no history stacks)
        localStorage.setItem(
            'notesApp_notes',
            JSON.stringify(state.notes.present)
        );
        // Persist filter preferences
        localStorage.setItem(
            'notesApp_filters',
            JSON.stringify(state.filters)
        );
    } catch (err) {
        // Silently fail if localStorage is unavailable (e.g. private browsing limits)
        console.warn('Could not persist state to localStorage:', err);
    }

    return result;
};

export const store = configureStore({
    reducer: {
        notes: notesReducer,
        filters: filtersReducer,
        ui: uiReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(localStorageMiddleware),
});

export default store;