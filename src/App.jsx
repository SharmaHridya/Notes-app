import { useState } from 'react'
import AddNote from './components/AddNote'
import Notes from './components/Notes'

function App() {


  return (
    <>
      <h1>Notes app</h1>
      <AddNote />
      <Notes />
    </>
  )
}

export default App
