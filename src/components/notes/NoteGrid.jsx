import React from 'react';
import { useSelector } from 'react-redux';
import { selectFilteredNotes, selectView, selectSearch } from '../../features/selectors';
import NoteCard from './NoteCard';
import TrashPanel from './TrashPanel';
import EmptyState from '../ui/EmptyState';
import StatsBar from '../stats/StatsBar';

export default function NoteGrid() {
  const view = useSelector(selectView);
  const notes = useSelector(selectFilteredNotes);
  const search = useSelector(selectSearch);

  // Trash view has its own dedicated panel
  if (view === 'trash') {
    return <TrashPanel />;
  }

  // Build the contextual empty state message
  const renderEmpty = () => {
    if (search.trim()) {
      return (
        <EmptyState
          emoji="🔍"
          title="No results found"
          description={`No notes match "${search}". Try a different search term.`}
        />
      );
    }
    if (view === 'important') {
      return (
        <EmptyState
          emoji="⭐"
          title="No important notes"
          description="Mark a note as important to see it here."
        />
      );
    }
    if (view === 'pinned') {
      return (
        <EmptyState
          emoji="📌"
          title="No pinned notes"
          description="Pin a note to keep it at the top of your list."
        />
      );
    }
    return (
      <EmptyState
        emoji="📝"
        title="No notes yet"
        description='Click "Add Note" to create your first note.'
      />
    );
  };

  return (
    <div className="flex flex-col gap-4">
      {/* ── Stats bar ─────────────────────────────── */}
      <StatsBar />

      {/* ── View title ────────────────────────────── */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">
          {view === 'active' ? 'All Notes' : view === 'important' ? 'Important' : 'Pinned'}
          <span className="ml-2 text-sm font-normal text-gray-400">
            ({notes.length} {notes.length === 1 ? 'note' : 'notes'})
          </span>
        </h2>
      </div>

      {/* ── Notes grid or empty state ─────────────── */}
      {notes.length === 0 ? (
        renderEmpty()
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-start">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      )}
    </div>
  );
}
