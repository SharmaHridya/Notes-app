import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  restoreNote,
  permanentDeleteNote,
  emptyTrash,
} from '../../features/notesSlice';
import { selectTrashedNotes } from '../../features/selectors';
import EmptyState from '../ui/EmptyState';

const formatDate = (iso) => {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
};

export default function TrashPanel() {
  const dispatch = useDispatch();
  const trashed = useSelector(selectTrashedNotes);

  return (
    <div className="flex flex-col gap-4">
      {/* ── Header row ──────────────────────────────── */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          🗑️ Trash
          <span className="text-sm font-normal text-gray-400">
            ({trashed.length} {trashed.length === 1 ? 'note' : 'notes'})
          </span>
        </h2>
        {trashed.length > 0 && (
          <button
            id="empty-trash-btn"
            onClick={() => {
              if (window.confirm('Permanently delete all notes in Trash? This cannot be undone.')) {
                dispatch(emptyTrash());
              }
            }}
            className="px-3 py-1.5 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors font-medium"
          >
            Empty Trash
          </button>
        )}
      </div>

      {/* ── Notes or empty state ─────────────────────── */}
      {trashed.length === 0 ? (
        <EmptyState
          emoji="🎉"
          title="Trash is empty"
          description="Deleted notes will appear here. You can restore or permanently remove them."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-start">
          {trashed.map((note) => (
            <article
              key={note.id}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col opacity-75 hover:opacity-100 transition-opacity"
            >
              <div className="p-4 flex flex-col gap-2 flex-1">
                {note.title && (
                  <h3 className="text-sm font-semibold text-gray-700 line-clamp-1">
                    {note.title}
                  </h3>
                )}
                <p className="text-sm text-gray-500 line-clamp-3">
                  {note.text || <span className="italic text-gray-400">Empty note</span>}
                </p>
                <p className="text-xs text-gray-400 mt-auto">
                  Deleted · {formatDate(note.updatedAt)}
                </p>
              </div>

              {/* Action row */}
              <div className="flex items-center border-t border-gray-100 divide-x divide-gray-100">
                <button
                  id={`restore-${note.id}`}
                  onClick={() => dispatch(restoreNote(note.id))}
                  className="flex-1 py-2 text-xs font-medium text-indigo-600 hover:bg-indigo-50 transition-colors"
                >
                  ↩ Restore
                </button>
                <button
                  id={`perm-del-${note.id}`}
                  onClick={() => {
                    if (window.confirm('Permanently delete this note?')) {
                      dispatch(permanentDeleteNote(note.id));
                    }
                  }}
                  className="flex-1 py-2 text-xs font-medium text-red-500 hover:bg-red-50 transition-colors"
                >
                  Delete Forever
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
