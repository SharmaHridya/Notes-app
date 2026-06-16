import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
    notes: [{ id: 1, text: "Hello world" }]
}

export const notesSlice = createSlice({
    name: "notes",
    initialState,
    reducers: {
        addNote: (state, action) => {
            const note = {
                id: nanoid(),
                text: action.payload
            }
            state.notes.push(note);
        },
        removeNote: (state, action) => {
            state.notes = state.notes.filter(note => note.id !== action.payload)
        },
        updateNote: (state, action) => {
            state.notes = state.notes.map(note => note.id === action.payload.id ? action.payload : note)
        }
    }
})

export const { addNote, removeNote, updateNote } = notesSlice.actions
export default notesSlice.reducer