import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  deleteNote,
  duplicateNote,
  toggleImportant,
  togglePin,
  setNoteColor,
} from '../../features/notesSlice';
import { openEditModal } from '../../features/uiSlice';
import { showToast } from '../../features/uiSlice';
import { NOTE_COLORS } from '../../features/notesSlice';

// ─── Helpers ────────────────────────────────────────────────────────────────────
const formatDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
    ' ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
};

const wordCount = (text) =>
  text.trim() ? text.trim().split(/\s+/).length : 0;

const CATEGORY_COLORS = {
  Study: 'bg-blue-100 text-blue-700',
  Work: 'bg-green-100 text-green-700',
  Personal: 'bg-pink-100 text-pink-700',
  Other: 'bg-gray-100 text-gray-600',
};

// ─── Color picker popover ───────────────────────────────────────────────────────
function ColorPicker({ noteId, currentColor, onClose }) {
  const dispatch = useDispatch();
  return (
    <div className="absolute top-8 right-0 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-2 flex gap-1.5 flex-wrap w-40">
      {NOTE_COLORS.map((c) => (
        <button
          key={c}
          onClick={() => { dispatch(setNoteColor({ id: noteId, color: c })); onClose(); }}
          className="w-6 h-6 rounded-full border-2 transition-transform hover:scale-110"
          style={{
            background: c,
            borderColor: c === currentColor ? '#6366f1' : '#e5e7eb',
          }}
          title={c}
        />
      ))}
    </div>
  );
}

// ─── Main NoteCard ──────────────────────────────────────────────────────────────
export default function NoteCard({ note }) {
  const dispatch = useDispatch();
  const [showColorPicker, setShowColorPicker] = useState(false);

  const handleCopy = async () => {
    const content = [note.title, note.text].filter(Boolean).join('\n\n');
    try {
      await navigator.clipboard.writeText(content);
      dispatch(showToast({ message: 'Note copied to clipboard!', type: 'success' }));
    } catch {
      dispatch(showToast({ message: 'Copy failed. Please try manually.', type: 'error' }));
    }
  };

  // Determine if the card background is dark enough to need white text
  const isDark = note.color !== '#ffffff' && note.color !== '#f1f5f9';

  return (
    <article
      className={`relative rounded-2xl border overflow-hidden flex flex-col transition-shadow hover:shadow-lg group ${
        note.important ? 'ring-2 ring-amber-400' : 'ring-0'
      }`}
      style={{ background: note.color || '#ffffff', borderColor: note.color === '#ffffff' ? '#e5e7eb' : 'transparent' }}
    >
      {/* ── Pin stripe on pinned notes ─────────── */}
      {note.pinned && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-indigo-500 rounded-t-2xl" />
      )}

      {/* ── Card body ──────────────────────────── */}
      <div className="flex flex-col gap-2 p-4 flex-1">
        {/* Badges row */}
        <div className="flex flex-wrap items-center gap-1.5 min-h-5">
          {note.pinned && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
              📌 Pinned
            </span>
          )}
          {note.important && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
              ⭐ Important
            </span>
          )}
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${CATEGORY_COLORS[note.category] || CATEGORY_COLORS.Other}`}>
            {note.category}
          </span>
        </div>

        {/* Title */}
        {note.title && (
          <h3 className="text-base font-semibold text-gray-900 leading-snug line-clamp-2">
            {note.title}
          </h3>
        )}

        {/* Text */}
        <p className="text-sm text-gray-600 leading-relaxed flex-1 line-clamp-4 whitespace-pre-wrap">
          {note.text || <span className="italic text-gray-400">No content</span>}
        </p>

        {/* Tags */}
        {note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1">
            {note.tags.map((t) => (
              <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 border border-gray-200">
                #{t}
              </span>
            ))}
          </div>
        )}

        {/* Stats + dates */}
        <div className="flex items-center justify-between mt-2 text-xs text-gray-400 gap-2">
          <span>{note.text.length} chars · {wordCount(note.text)} words</span>
          <span className="text-right">
            {note.updatedAt !== note.createdAt
              ? `Edited ${formatDate(note.updatedAt)}`
              : formatDate(note.createdAt)}
          </span>
        </div>
      </div>

      {/* ── Action bar (visible on hover) ──────── */}
      <div className="flex items-center justify-between border-t border-black/5 px-3 py-2 bg-white/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="flex items-center gap-0.5">
          {/* Edit */}
          <ActionBtn
            id={`edit-${note.id}`}
            title="Edit"
            onClick={() => dispatch(openEditModal(note.id))}
            icon="✏️"
          />
          {/* Duplicate */}
          <ActionBtn
            id={`dup-${note.id}`}
            title="Duplicate"
            onClick={() => dispatch(duplicateNote(note.id))}
            icon="📋"
          />
          {/* Copy */}
          <ActionBtn
            id={`copy-${note.id}`}
            title="Copy to clipboard"
            onClick={handleCopy}
            icon="📄"
          />
          {/* Color */}
          <div className="relative">
            <ActionBtn
              id={`color-${note.id}`}
              title="Change color"
              onClick={() => setShowColorPicker((v) => !v)}
              icon="🎨"
            />
            {showColorPicker && (
              <ColorPicker
                noteId={note.id}
                currentColor={note.color}
                onClose={() => setShowColorPicker(false)}
              />
            )}
          </div>
        </div>

        <div className="flex items-center gap-0.5">
          {/* Important toggle */}
          <ActionBtn
            id={`imp-${note.id}`}
            title={note.important ? 'Unmark important' : 'Mark important'}
            onClick={() => dispatch(toggleImportant(note.id))}
            icon={note.important ? '⭐' : '☆'}
            active={note.important}
          />
          {/* Pin toggle */}
          <ActionBtn
            id={`pin-${note.id}`}
            title={note.pinned ? 'Unpin' : 'Pin'}
            onClick={() => dispatch(togglePin(note.id))}
            icon={note.pinned ? '📌' : '📍'}
            active={note.pinned}
          />
          {/* Delete (soft) */}
          <ActionBtn
            id={`del-${note.id}`}
            title="Move to Trash"
            onClick={() => dispatch(deleteNote(note.id))}
            icon="🗑️"
            danger
          />
        </div>
      </div>
    </article>
  );
}

// ─── Small action icon button ───────────────────────────────────────────────────
function ActionBtn({ id, title, onClick, icon, active, danger }) {
  return (
    <button
      id={id}
      onClick={onClick}
      title={title}
      className={`p-1.5 rounded-lg text-sm transition-colors ${
        danger
          ? 'hover:bg-red-50 hover:text-red-600'
          : active
          ? 'bg-indigo-50 text-indigo-600'
          : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
      }`}
    >
      {icon}
    </button>
  );
}
