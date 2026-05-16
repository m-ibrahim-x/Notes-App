import NoteItem from "./NoteItem/NoteItem";
import { FaCirclePlus } from "react-icons/fa6";

export default function Sidebar({
    notes,
    handleAddNote,
    setActiveNoteId,
    activeNoteId,
    searchTerm,
    setSearchTerm,
}) {
    return (
        <aside className="w-72 bg-neutral-900 h-full flex flex-col p-4 gap-2">
        {/* Logo */}
        <h1 className="text-stone-100 text-lg font-bold mb-2 tracking-tight">
            ✦ MyNotes
        </h1>

        {/* Add Button */}
        <button
            className="
            flex items-center gap-2
            bg-amber-500 hover:bg-amber-400
            text-neutral-900 font-bold text-sm
            rounded-lg px-3 py-2.5
            transition-colors
            "
            onClick={handleAddNote}
        >
            <FaCirclePlus />
            New Note
        </button>
        
        {/* Search Input */}
        <input
        type="text"
        placeholder="Search notes..."
        value={searchTerm}
        onChange={(e) =>
            setSearchTerm(e.target.value)
        }
        className="
            bg-neutral-800
            border border-neutral-700
            rounded-lg
            px-3 py-2
            text-sm
            text-stone-200
            outline-none
            focus:border-amber-400
            placeholder:text-neutral-500
        "
        /> 

        {/* Notes List */}
        <ul className="flex flex-col gap-2 mt-2 overflow-y-auto flex-1">
            {notes.map((note) => (
            <NoteItem
                key={note.id}
                note={note}
                setActiveNoteId={setActiveNoteId}
                activeNoteId={activeNoteId}
            />
            ))}
        </ul>
        </aside>
    );
}
