import { useEffect, useState } from "react"
import type { Note } from "../logic/interfaces"
import DeleteNote from "./DeleteNote"

const ListNotes = ({ notes, setNotes }: { notes: Note[] | [], setNotes: React.Dispatch<React.SetStateAction<Note[]>> }) => {
    const [isLoaded, setIsLoaded] = useState<boolean>(false)

    useEffect(() => {
        const saved = localStorage.getItem("notes")
        if (saved)
            setNotes(JSON.parse(saved))
        setIsLoaded(true)
    }, [])

    useEffect(() => {
        if (isLoaded)
            localStorage.setItem("notes", JSON.stringify(notes))
    }, [notes])

    return (
        <div>
            {notes.map(note =>
                <div
                    key={note.id}
                    className="flex w-96 justify-between items-center bg-slate-200 p-2 m-2 rounded-lg"
                >
                    <div>
                        {note.text}
                    </div>
                    <div>
                        <DeleteNote id={note.id} notes={notes} setNotes={setNotes} />
                    </div>
                </div>
            )}
        </div>
    )
}

export default ListNotes