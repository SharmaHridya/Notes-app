import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setView, setCategory, setTag, setSortBy, resetFilters } from '../../features/filtersSlice';
import { deleteAllNotes } from '../../features/notesSlice';
import {
  selectView,
  selectCategory,
  selectTagFilter,
  selectSortBy,
  selectAllTags,
  selectStats,
} from '../../features/selectors';
import { CATEGORIES } from '../../features/notesSlice';

// ─── Nav item button ────────────────────────────────────────────────────────────
function NavItem({ id, label, icon, active, count, onClick }) {
  return (
    <button
      id={id}
      onClick={onClick}
      className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
        active
          ? 'bg-indigo-50 text-indigo-700'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      <span className="flex items-center gap-2">
        {icon}
        {label}
      </span>
      {count !== undefined && (
        <span className={`text-xs rounded-full px-2 py-0.5 font-semibold ${
          active ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-500'
        }`}>
          {count}
        </span>
      )}
    </button>
  );
}

// ─── Section divider ────────────────────────────────────────────────────────────
function SectionLabel({ children }) {
  return (
    <p className="px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gray-400 mt-4 mb-1">
      {children}
    </p>
  );
}

export default function Sidebar() {
  const dispatch = useDispatch();
  const view = useSelector(selectView);
  const category = useSelector(selectCategory);
  const tagFilter = useSelector(selectTagFilter);
  const sortBy = useSelector(selectSortBy);
  const allTags = useSelector(selectAllTags);
  const stats = useSelector(selectStats);

  // Mobile sidebar toggle
  const [open, setOpen] = useState(false);

  const sidebarContent = (
    <div className="flex flex-col h-full overflow-y-auto py-4 px-2 gap-1">
      {/* ── Views ─────────────────────────────────────── */}
      <SectionLabel>Views</SectionLabel>
      <NavItem
        id="view-all"
        label="All Notes"
        active={view === 'active'}
        count={stats.total}
        onClick={() => dispatch(setView('active'))}
        icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        }
      />
      <NavItem
        id="view-important"
        label="Important"
        active={view === 'important'}
        count={stats.important}
        onClick={() => dispatch(setView('important'))}
        icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
        }
      />
      <NavItem
        id="view-pinned"
        label="Pinned"
        active={view === 'pinned'}
        count={stats.pinned}
        onClick={() => dispatch(setView('pinned'))}
        icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        }
      />
      <NavItem
        id="view-trash"
        label="Trash"
        active={view === 'trash'}
        count={stats.trashed}
        onClick={() => dispatch(setView('trash'))}
        icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        }
      />

      {/* ── Category filter ────────────────────────── */}
      {view !== 'trash' && (
        <>
          <SectionLabel>Category</SectionLabel>
          <NavItem
            id="cat-all"
            label="All Categories"
            active={category === 'all'}
            onClick={() => dispatch(setCategory('all'))}
            icon={<span className="w-2 h-2 rounded-full bg-gray-300 inline-block" />}
          />
          {CATEGORIES.map((cat) => (
            <NavItem
              key={cat}
              id={`cat-${cat.toLowerCase()}`}
              label={cat}
              active={category === cat}
              count={stats.byCategory[cat]}
              onClick={() => dispatch(setCategory(cat))}
              icon={
                <span className={`w-2 h-2 rounded-full inline-block ${
                  cat === 'Study' ? 'bg-blue-400' :
                  cat === 'Work' ? 'bg-green-400' :
                  cat === 'Personal' ? 'bg-pink-400' :
                  'bg-gray-400'
                }`} />
              }
            />
          ))}
        </>
      )}

      {/* ── Tags filter ────────────────────────────── */}
      {view !== 'trash' && allTags.length > 0 && (
        <>
          <SectionLabel>Tags</SectionLabel>
          <div className="flex flex-wrap gap-1 px-3 pb-2">
            {tagFilter && (
              <button
                onClick={() => dispatch(setTag(''))}
                className="text-xs px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-medium"
              >
                ✕ Clear
              </button>
            )}
            {allTags.map((t) => (
              <button
                key={t}
                onClick={() => dispatch(setTag(tagFilter === t ? '' : t))}
                className={`text-xs px-2 py-0.5 rounded-full border transition-colors ${
                  tagFilter === t
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
                }`}
              >
                #{t}
              </button>
            ))}
          </div>
        </>
      )}

      {/* ── Sort ───────────────────────────────────── */}
      {view !== 'trash' && (
        <>
          <SectionLabel>Sort By</SectionLabel>
          <div className="px-3">
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
              className="w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5 text-gray-700 bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="az">Alphabetical A–Z</option>
              <option value="za">Alphabetical Z–A</option>
            </select>
          </div>
        </>
      )}

      {/* ── Reset filters ──────────────────────────── */}
      {view !== 'trash' && (
        <div className="px-3 mt-3">
          <button
            id="reset-filters-btn"
            onClick={() => dispatch(resetFilters())}
            className="w-full text-xs text-gray-400 hover:text-indigo-600 transition-colors py-1"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* ── Danger zone ────────────────────────────── */}
      {view === 'active' && (
        <div className="px-3 mt-auto pt-4 border-t border-gray-100">
          <button
            id="delete-all-btn"
            onClick={() => {
              if (window.confirm('Move all notes to Trash?')) {
                dispatch(deleteAllNotes());
              }
            }}
            className="w-full text-xs text-red-400 hover:text-red-600 transition-colors py-1"
          >
            Move All to Trash
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="md:hidden fixed bottom-4 left-4 z-30 w-10 h-10 rounded-full bg-indigo-600 text-white shadow-lg flex items-center justify-center"
        onClick={() => setOpen(!open)}
        aria-label="Toggle sidebar"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
        </svg>
      </button>

      {/* Mobile overlay */}
      {open && (
        <div
          className="md:hidden fixed inset-0 bg-black/30 z-20"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed md:relative z-20 md:z-auto
          top-0 left-0 h-full md:h-auto
          w-64 shrink-0
          bg-white border-r border-gray-200
          transition-transform duration-200
          ${open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
        style={{ paddingTop: open ? '0' : undefined }}
      >
        {/* Add top padding on mobile so sidebar doesn't overlap header */}
        <div className="md:h-full flex flex-col" style={{ paddingTop: open ? '64px' : 0 }}>
          {sidebarContent}
        </div>
      </aside>
    </>
  );
}
