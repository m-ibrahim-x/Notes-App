import Sidebar from "./components/Sidebar/Sidebar";
import NoteEditor from "./components/NoteEditor/NoteEditor";
import { useState, useEffect } from "react";

function App() {
  
  // Notes State
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes-app-data");
    
    return savedNotes
    ? JSON.parse(savedNotes)
    : [
      {
        id: 1,
        title: "First Note",
        body: "Learn useState and props",
        lastModified: Date.now(),
      },
    ];
  });

  // Render Data
  useEffect(() => {
    localStorage.setItem("notes-app-data", JSON.stringify(notes));
  }, [notes]);
  
  // Active Note State
  const [activeNoteId, setActiveNoteId] = useState(notes[0]?.id || null);

  // Get Active Note
  const activeNote = notes.find((note) => note.id === activeNoteId);

  // Add Note
  const handleAddNote = () => {
    const newNote = {
      id: Date.now(),
      title: "",
      body: "",
      lastModified: Date.now(),
    };

    setNotes([newNote, ...notes]);

    setActiveNoteId(newNote.id);
  };

  // Update Note
  const handleUpdateNote = (updatedNote) => {
    const updatedNotesArray = notes.map((note) => {
      if (note.id === updatedNote.id) {
        return {
          ...updatedNote,
          lastModified: Date.now(),
        };
      }

      return note;
    });

    const sortedNotes = [...updatedNotesArray].sort(
      (a, b) => b.lastModified - a.lastModified,
    );

    setNotes([...sortedNotes]);
  };

  // Delete Note
  const handleDeleteNote = (id) => {
    const filteredNotes = notes.filter((note) => note.id !== id);

    setNotes(filteredNotes);

    // فتح أول نوت بعد الحذف
    if (filteredNotes.length > 0) {
      setActiveNoteId(filteredNotes[0].id);
    } else {
      setActiveNoteId(null);
    }
  };

  // Search State
  const [searchTerm, setSearchTerm] = useState("");

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );


  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar
        notes={filteredNotes}
        handleAddNote={handleAddNote}
        setActiveNoteId={setActiveNoteId}
        activeNoteId={activeNoteId}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <NoteEditor
        note={activeNote}
        handleUpdateNote={handleUpdateNote}
        handleDeleteNote={handleDeleteNote}
      />
    </div>
  );
}

export default App;
