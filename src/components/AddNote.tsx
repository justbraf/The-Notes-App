import { useState } from "react"
import type { Note } from "../logic/interfaces"


const AddNote = ({ notes, setNotes }: { notes: Note[] | [], setNotes: React.Dispatch<React.SetStateAction<Note[]>> }) => {
    const [text, setText] = useState<string>("")

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value)
    }

    const handleAddNote = () => {
        if (!text.trim()) return
        setNotes([
            ...notes,
            { id: Date.now(), text: text }
        ])
        setText("")
    }

    return (
        <div className="flex flex-col gap-1 w-96 items-center my-4">
            <input
                value={text}
                onChange={handleChange}
                onKeyDown={(e) => { if (e.key === "Enter")handleAddNote() }}
                type="text"
                placeholder="Add a Note"
                className="border-2 border-gray-300 rounded-md py-1 px-2 w-full"
            />
            <button
                type="button"
                onClick={handleAddNote}
                className="bg-blue-500 text-white w-full py-1 px-2 cursor-pointer rounded-md"
            >Add Note</button>
        </div>
    )
}

export default AddNote