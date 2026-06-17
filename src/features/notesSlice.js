import { createSlice } from '@reduxjs/toolkit';

export const CATEGORIES = ['Study', 'Work', 'Personal', 'Other'];

export const NOTE_COLORS = [
  '#ffffff',
  '#fef3c7',
  '#dcfce7',
  '#dbeafe',
  '#fce7f3',
  '#f1f5f9',
];

const cloneNotes = (notes) =>
  notes.map((note) => ({
    ...note,
    tags: [...(note.tags ?? [])],
  }));

const createId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
};

const normalizeNote = (note) => {
  const now = new Date().toISOString();

  return {
    id: note.id ?? createId(),
    title: note.title ?? '',
    text: note.text ?? '',
    category: CATEGORIES.includes(note.category) ? note.category : 'Other',
    tags: Array.isArray(note.tags) ? note.tags : [],
    color: NOTE_COLORS.includes(note.color) ? note.color : '#ffffff',
    important: Boolean(note.important),
    pinned: Boolean(note.pinned),
    deleted: Boolean(note.deleted),
    createdAt: note.createdAt ?? now,
    updatedAt: note.updatedAt ?? now,
  };
};

const loadNotesFromStorage = () => {
  try {
    const raw = localStorage.getItem('notesApp_notes');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(normalizeNote) : [];
  } catch {
    return [];
  }
};

const rememberPresent = (state) => {
  state.past.push(cloneNotes(state.present));
  state.future = [];
};

const updateNote = (state, id, update) => {
  const note = state.present.find((item) => item.id === id);
  if (!note) return;

  rememberPresent(state);
  update(note);
  note.updatedAt = new Date().toISOString();
};

const initialState = {
  past: [],
  present: loadNotesFromStorage(),
  future: [],
};

export const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    addNote: (state, action) => {
      rememberPresent(state);
      state.present.unshift(normalizeNote(action.payload ?? {}));
    },
    editNote: (state, action) => {
      const { id, changes } = action.payload;
      updateNote(state, id, (note) => {
        Object.assign(note, {
          ...changes,
          tags: Array.isArray(changes.tags) ? changes.tags : note.tags,
          deleted: note.deleted,
          createdAt: note.createdAt,
          id: note.id,
        });
      });
    },
    deleteNote: (state, action) => {
      updateNote(state, action.payload, (note) => {
        note.deleted = true;
      });
    },
    restoreNote: (state, action) => {
      updateNote(state, action.payload, (note) => {
        note.deleted = false;
      });
    },
    permanentDeleteNote: (state, action) => {
      const noteExists = state.present.some((note) => note.id === action.payload);
      if (!noteExists) return;

      rememberPresent(state);
      state.present = state.present.filter((note) => note.id !== action.payload);
    },
    emptyTrash: (state) => {
      if (!state.present.some((note) => note.deleted)) return;

      rememberPresent(state);
      state.present = state.present.filter((note) => !note.deleted);
    },
    duplicateNote: (state, action) => {
      const source = state.present.find((note) => note.id === action.payload);
      if (!source) return;

      rememberPresent(state);
      const now = new Date().toISOString();
      state.present.unshift({
        ...source,
        id: createId(),
        title: source.title ? `${source.title} Copy` : '',
        tags: [...source.tags],
        deleted: false,
        createdAt: now,
        updatedAt: now,
      });
    },
    toggleImportant: (state, action) => {
      updateNote(state, action.payload, (note) => {
        note.important = !note.important;
      });
    },
    togglePin: (state, action) => {
      updateNote(state, action.payload, (note) => {
        note.pinned = !note.pinned;
      });
    },
    setNoteColor: (state, action) => {
      const { id, color } = action.payload;
      updateNote(state, id, (note) => {
        note.color = NOTE_COLORS.includes(color) ? color : '#ffffff';
      });
    },
    deleteAllNotes: (state) => {
      const activeNotes = state.present.filter((note) => !note.deleted);
      if (activeNotes.length === 0) return;

      rememberPresent(state);
      const now = new Date().toISOString();
      state.present.forEach((note) => {
        if (!note.deleted) {
          note.deleted = true;
          note.updatedAt = now;
        }
      });
    },
    undo: (state) => {
      const previous = state.past.pop();
      if (!previous) return;

      state.future.unshift(cloneNotes(state.present));
      state.present = previous;
    },
    redo: (state) => {
      const next = state.future.shift();
      if (!next) return;

      state.past.push(cloneNotes(state.present));
      state.present = next;
    },
  },
});

export const {
  addNote,
  editNote,
  deleteNote,
  restoreNote,
  permanentDeleteNote,
  emptyTrash,
  duplicateNote,
  toggleImportant,
  togglePin,
  setNoteColor,
  deleteAllNotes,
  undo,
  redo,
} = notesSlice.actions;

export default notesSlice.reducer;
