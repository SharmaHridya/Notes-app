import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addNote, editNote } from '../../features/notesSlice';
import { closeAddModal, closeEditModal } from '../../features/uiSlice';
import { selectIsAddModalOpen, selectEditingNoteId, selectAllNotes } from '../../features/selectors';
import { CATEGORIES, NOTE_COLORS } from '../../features/notesSlice';

const EMPTY_FORM = {
  title: '',
  text: '',
  category: 'Other',
  tags: [],
  color: '#ffffff',
  important: false,
  pinned: false,
};

export default function NoteModal() {
  const dispatch = useDispatch();
  const isAddOpen = useSelector(selectIsAddModalOpen);
  const editingId = useSelector(selectEditingNoteId);
  const allNotes = useSelector(selectAllNotes);

  const isEditing = !!editingId;
  const noteToEdit = isEditing ? allNotes.find((n) => n.id === editingId) : null;

  // ── Form state ──────────────────────────────────────────────────────────────
  const [form, setForm] = useState(EMPTY_FORM);
  const [tagInput, setTagInput] = useState('');
  const textareaRef = useRef(null);

  // Populate form when editing an existing note
  useEffect(() => {
    if (noteToEdit) {
      setForm({
        title: noteToEdit.title,
        text: noteToEdit.text,
        category: noteToEdit.category,
        tags: [...noteToEdit.tags],
        color: noteToEdit.color,
        important: noteToEdit.important,
        pinned: noteToEdit.pinned,
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setTagInput('');
    // Focus textarea after mount
    setTimeout(() => textareaRef.current?.focus(), 50);
  }, [editingId, isAddOpen]);

  // ── Handlers ────────────────────────────────────────────────────────────────
  const closeModal = () => {
    if (isEditing) dispatch(closeEditModal());
    else dispatch(closeAddModal());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.text.trim() && !form.title.trim()) return;

    if (isEditing) {
      dispatch(editNote({ id: editingId, changes: form }));
    } else {
      dispatch(addNote(form));
    }
    closeModal();
  };

  const addTag = () => {
    const t = tagInput.trim();
    if (t && !form.tags.includes(t)) {
      setForm((f) => ({ ...f, tags: [...f.tags, t] }));
    }
    setTagInput('');
  };

  const removeTag = (tag) => {
    setForm((f) => ({ ...f, tags: f.tags.filter((t) => t !== tag) }));
  };

  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') closeModal(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isEditing]);

  const wordCount = form.text.trim() ? form.text.trim().split(/\s+/).length : 0;

  return (
    <>
      {/* ── Backdrop ────────────────────────────────── */}
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
        onClick={closeModal}
        aria-hidden="true"
      />

      {/* ── Modal panel ─────────────────────────────── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isEditing ? 'Edit note' : 'Add note'}
        className="fixed z-50 inset-0 flex items-center justify-center p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
          style={{ borderTop: `4px solid ${form.color === '#ffffff' ? '#6366f1' : form.color}` }}
        >
          {/* ── Header ──────────────────────────────── */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-900">
              {isEditing ? 'Edit Note' : 'New Note'}
            </h2>
            <button
              type="button"
              onClick={closeModal}
              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* ── Scrollable body ──────────────────────── */}
          <div className="flex flex-col gap-4 px-5 py-4 overflow-y-auto flex-1">
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                Title (optional)
              </label>
              <input
                id="note-title"
                type="text"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="Note title…"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
              />
            </div>

            {/* Content */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                Content <span className="text-red-400">*</span>
              </label>
              <textarea
                id="note-text"
                ref={textareaRef}
                value={form.text}
                onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
                placeholder="Write your note here…"
                rows={5}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none resize-y transition-all"
              />
              <p className="text-xs text-gray-400 mt-1 text-right">
                {form.text.length} chars · {wordCount} words
              </p>
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                Category
              </label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    id={`modal-cat-${cat.toLowerCase()}`}
                    onClick={() => setForm((f) => ({ ...f, category: cat }))}
                    className={`px-3 py-1 text-sm rounded-full border font-medium transition-colors ${
                      form.category === cat
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                Tags
              </label>
              <div className="flex gap-2">
                <input
                  id="tag-input"
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') { e.preventDefault(); addTag(); }
                  }}
                  placeholder="Add a tag…"
                  className="flex-1 px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none"
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                >
                  Add
                </button>
              </div>
              {form.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {form.tags.map((t) => (
                    <span key={t} className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                      #{t}
                      <button
                        type="button"
                        onClick={() => removeTag(t)}
                        className="hover:text-red-500 transition-colors ml-0.5"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Color picker */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                Note Color
              </label>
              <div className="flex gap-2 flex-wrap">
                {NOTE_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, color: c }))}
                    className="w-7 h-7 rounded-full border-2 transition-transform hover:scale-110"
                    style={{
                      background: c,
                      borderColor: form.color === c ? '#6366f1' : '#d1d5db',
                    }}
                    title={c}
                  />
                ))}
              </div>
            </div>

            {/* Toggles: Important + Pinned */}
            <div className="flex gap-4">
              <ToggleSwitch
                id="modal-important"
                label="⭐ Important"
                checked={form.important}
                onChange={(v) => setForm((f) => ({ ...f, important: v }))}
              />
              <ToggleSwitch
                id="modal-pinned"
                label="📌 Pinned"
                checked={form.pinned}
                onChange={(v) => setForm((f) => ({ ...f, pinned: v }))}
              />
            </div>
          </div>

          {/* ── Footer ──────────────────────────────── */}
          <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-gray-100 bg-gray-50">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              id="modal-submit"
              className="px-5 py-2 text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-sm transition-colors"
            >
              {isEditing ? 'Save Changes' : 'Add Note'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

// ─── Toggle switch sub-component ───────────────────────────────────────────────
function ToggleSwitch({ id, label, checked, onChange }) {
  return (
    <label htmlFor={id} className="flex items-center gap-2 cursor-pointer select-none">
      <div
        onClick={() => onChange(!checked)}
        className={`relative w-9 h-5 rounded-full transition-colors ${
          checked ? 'bg-indigo-600' : 'bg-gray-200'
        }`}
      >
        <span
          className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${
            checked ? 'translate-x-4' : 'translate-x-0.5'
          }`}
        />
      </div>
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  );
}
