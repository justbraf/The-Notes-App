import { useState } from "react"
import AddNote from "./components/AddNote"
import type { Note } from "./logic/interfaces"
import ListNotes from "./components/ListNotes"

function App() {
  const [notes, setNotes] = useState<Note[] | []>([])

  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="text-2xl">The Notes App</h1>
      <AddNote notes={notes} setNotes={setNotes} />
      <ListNotes notes={notes} setNotes={setNotes} />
    </div>
  )
}

export default App