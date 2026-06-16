import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeNote } from '../features/NotesSlice'

function Notes() {

    const notes = useSelector((state) => state.notes);
    const dispatch = useDispatch();

    return (
        <ul className='space-y-2'>
            {notes.map((note) => (
                <li className='flex justify-between items-center bg-indigo-400' key={note.id}>
                    <div>{note.text}</div>
                    <button className='text-white bg-red-500 px-2 py-1 rounded-md' onClick={() => dispatch(removeNote(note.id))}>Remove</button>
                </li>
            ))}
        </ul>
    )
}

export default Notes