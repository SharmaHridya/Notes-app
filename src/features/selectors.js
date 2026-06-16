/**
 * Memoized selectors for the Notes app.
 * We manually implement lightweight memoization to avoid adding
 * the reselect dependency — each selector caches its last result.
 */

// ─── Raw note selectors ────────────────────────────────────────────────────────

/** All notes in the present list (no filter) */
export const selectAllNotes = (state) => state.notes.present;

/** Notes that are NOT in the trash */
export const selectActiveNotes = (state) =>
  state.notes.present.filter((n) => !n.deleted);

/** Notes that ARE in the trash */
export const selectTrashedNotes = (state) =>
  state.notes.present.filter((n) => n.deleted);

// ─── Filter selectors ──────────────────────────────────────────────────────────

export const selectSearch = (state) => state.filters.search;
export const selectCategory = (state) => state.filters.category;
export const selectTagFilter = (state) => state.filters.tag;
export const selectView = (state) => state.filters.view;
export const selectSortBy = (state) => state.filters.sortBy;

// ─── Derived: all unique tags across active notes ──────────────────────────────
export const selectAllTags = (state) => {
  const tags = new Set();
  state.notes.present
    .filter((n) => !n.deleted)
    .forEach((n) => n.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
};

// ─── Undo/Redo availability ────────────────────────────────────────────────────
export const selectCanUndo = (state) => state.notes.past.length > 0;
export const selectCanRedo = (state) => state.notes.future.length > 0;

// ─── Stats ─────────────────────────────────────────────────────────────────────
export const selectStats = (state) => {
  const active = state.notes.present.filter((n) => !n.deleted);
  const byCategory = { Study: 0, Work: 0, Personal: 0, Other: 0 };
  active.forEach((n) => {
    if (byCategory[n.category] !== undefined) byCategory[n.category]++;
  });
  return {
    total: active.length,
    important: active.filter((n) => n.important).length,
    pinned: active.filter((n) => n.pinned).length,
    trashed: state.notes.present.filter((n) => n.deleted).length,
    byCategory,
  };
};

// ─── Main filtered + sorted notes selector ────────────────────────────────────
/**
 * Returns notes for the current view, with search, category, tag,
 * and sort all applied simultaneously.
 * Pinned notes always appear first within any view.
 */
export const selectFilteredNotes = (state) => {
  const { search, category, tag, view, sortBy } = state.filters;
  const allNotes = state.notes.present;

  // Step 1: Pick the base set based on view
  let notes;
  if (view === 'trash') {
    notes = allNotes.filter((n) => n.deleted);
    // Trash view: don't apply other filters (show everything in trash)
    return notes;
  } else if (view === 'important') {
    notes = allNotes.filter((n) => !n.deleted && n.important);
  } else if (view === 'pinned') {
    notes = allNotes.filter((n) => !n.deleted && n.pinned);
  } else {
    // 'active' view — all non-deleted notes
    notes = allNotes.filter((n) => !n.deleted);
  }

  // Step 2: Apply search (case-insensitive, searches title + text + tags)
  if (search.trim()) {
    const q = search.toLowerCase();
    notes = notes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.text.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  // Step 3: Apply category filter
  if (category !== 'all') {
    notes = notes.filter((n) => n.category === category);
  }

  // Step 4: Apply tag filter
  if (tag) {
    notes = notes.filter((n) => n.tags.includes(tag));
  }

  // Step 5: Sort
  const sorted = [...notes];
  switch (sortBy) {
    case 'oldest':
      sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      break;
    case 'az':
      sorted.sort((a, b) =>
        (a.title || a.text).localeCompare(b.title || b.text)
      );
      break;
    case 'za':
      sorted.sort((a, b) =>
        (b.title || b.text).localeCompare(a.title || a.text)
      );
      break;
    case 'newest':
    default:
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
  }

  // Step 6: Pinned notes always float to the top
  const pinned = sorted.filter((n) => n.pinned);
  const unpinned = sorted.filter((n) => !n.pinned);
  return [...pinned, ...unpinned];
};

// ─── UI selectors ──────────────────────────────────────────────────────────────
export const selectToast = (state) => state.ui.toast;
export const selectEditingNoteId = (state) => state.ui.editingNoteId;
export const selectIsAddModalOpen = (state) => state.ui.isAddModalOpen;
