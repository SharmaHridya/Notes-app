import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { openAddModal } from '../../features/uiSlice';
import { setSearch } from '../../features/filtersSlice';
import { undo, redo } from '../../features/notesSlice';
import {
  selectCanUndo,
  selectCanRedo,
  selectSearch,
} from '../../features/selectors';

// ─── Icon SVGs (inline for zero-dependency) ────────────────────────────────────
const SearchIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);
const UndoIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
  </svg>
);
const RedoIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M21 10H11a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6" />
  </svg>
);
const PlusIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M12 4v16m8-8H4" />
  </svg>
);

export default function Header() {
  const dispatch = useDispatch();
  const canUndo = useSelector(selectCanUndo);
  const canRedo = useSelector(selectCanRedo);
  const search = useSelector(selectSearch);

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center gap-3 px-4 md:px-6 py-3">
        {/* ── Logo ──────────────────────────────────── */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
              <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
            </svg>
          </div>
          <h1 className="text-lg font-bold text-gray-900 hidden sm:block">NotesApp</h1>
        </div>

        {/* ── Search bar ────────────────────────────── */}
        <div className="flex-1 relative max-w-lg">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <SearchIcon />
          </span>
          <input
            id="global-search"
            type="text"
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            placeholder="Search notes…"
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
          />
          {search && (
            <button
              onClick={() => dispatch(setSearch(''))}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        {/* ── Undo / Redo ───────────────────────────── */}
        <div className="flex items-center gap-1">
          <button
            id="undo-btn"
            onClick={() => dispatch(undo())}
            disabled={!canUndo}
            title="Undo (last action)"
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <UndoIcon />
          </button>
          <button
            id="redo-btn"
            onClick={() => dispatch(redo())}
            disabled={!canRedo}
            title="Redo"
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <RedoIcon />
          </button>
        </div>

        {/* ── Add Note button ───────────────────────── */}
        <button
          id="add-note-btn"
          onClick={() => dispatch(openAddModal())}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors shrink-0"
        >
          <PlusIcon />
          <span className="hidden sm:inline">Add Note</span>
        </button>
      </div>
    </header>
  );
}
