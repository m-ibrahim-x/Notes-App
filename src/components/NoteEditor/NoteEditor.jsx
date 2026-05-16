import { MdDeleteForever } from "react-icons/md";

export default function NoteEditor({
    note,
    handleUpdateNote,
    handleDeleteNote,
}) {

    if (!note) {
        return (
        <div className="flex-1 flex items-center justify-center bg-stone-50">
            <h2 className="text-stone-400 text-xl">
            No Active Note
            </h2>
        </div>
        );
    }

    return (
        <main className="flex-1 flex flex-col p-8 bg-stone-50">

        {/* Header */}
        <div className="flex justify-between items-start mb-2">

            <input
            type="text"
            placeholder="Note title..."
            className="
                text-2xl font-bold text-amber-500
                bg-transparent outline-none w-full
                placeholder:text-stone-300
            "
            value={note.title}
            onChange={(e) =>
                handleUpdateNote({
                ...note,
                title: e.target.value,
                })
            }
            />

            <button
            className="
                flex items-center gap-1
                text-xs text-red-400
                hover:text-red-600 hover:bg-red-50
                px-3 py-1.5 rounded-md
                transition-colors shrink-0 ml-4
            "
            onClick={() => handleDeleteNote(note.id)}
            >
            <MdDeleteForever />
            Delete
            </button>

        </div>

        {/* Date */}
        <p className="text-xs text-amber-500 mb-4">
            Last edited:{" "}
            {new Date(note.lastModified).toLocaleDateString()}
        </p>

        {/* Divider */}
        <hr className="border-stone-200 mb-4" />

        {/* Body */}
        <textarea
            placeholder="Start writing..."
            className="
            flex-1 resize-none bg-transparent
            outline-none text-neutral-700
            text-sm leading-relaxed
            placeholder:text-stone-300
            "
            dir="auto"
            value={note.body}
            onChange={(e) =>
            handleUpdateNote({
                ...note,
                body: e.target.value,
            })
            }
        />

        </main>
    );
}