import { createSlice } from '@reduxjs/toolkit';

// ─── Load persisted filters from localStorage ─────────────────────────────────
const loadFiltersFromStorage = () => {
  try {
    const raw = localStorage.getItem('notesApp_filters');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const savedFilters = loadFiltersFromStorage();

const initialState = {
  search: savedFilters.search ?? '',
  category: savedFilters.category ?? 'all',  // 'all' | 'Study' | 'Work' | 'Personal' | 'Other'
  tag: savedFilters.tag ?? '',               // filter by specific tag (empty = no filter)
  view: savedFilters.view ?? 'active',       // 'active' | 'important' | 'pinned' | 'trash'
  sortBy: savedFilters.sortBy ?? 'newest',   // 'newest' | 'oldest' | 'az' | 'za'
};

export const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setTag: (state, action) => {
      state.tag = action.payload;
    },
    setView: (state, action) => {
      state.view = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    // Reset all filters to defaults (keep current view)
    resetFilters: (state) => {
      state.search = '';
      state.category = 'all';
      state.tag = '';
      state.sortBy = 'newest';
    },
  },
});

export const { setSearch, setCategory, setTag, setView, setSortBy, resetFilters } =
  filtersSlice.actions;

export default filtersSlice.reducer;
