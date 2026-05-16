export default function NoteItem({
    note,
    setActiveNoteId,
    activeNoteId,
}) {

    const isActive = note.id === activeNoteId;

    return (
        <li
        onClick={() => setActiveNoteId(note.id)}
        className={`
            px-3 py-2.5 rounded-lg cursor-pointer border
            transition-all duration-200

            ${
            isActive
                ? "bg-amber-500/10 border-amber-400"
                : "bg-neutral-800 border-neutral-700 hover:bg-neutral-700"
            }
        `}
        >

        {/* Title */}
        <p
            className={`
            text-sm truncate font-medium

            ${
                isActive
                ? "text-amber-300"
                : "text-stone-200"
            }
            `}
        >
            {note.title || "Untitled Note"}
        </p>

        {/* Date */}
        <p className="text-neutral-500 text-xs mt-1">
            {new Date(note.lastModified).toLocaleDateString()}
        </p>

        </li>
    );
}