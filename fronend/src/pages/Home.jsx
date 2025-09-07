import { useEffect, useState } from "react";
import api from "../api";
import NoteCard from "../components/NoteCard";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const navigate = useNavigate();

  // Load notes
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    const res = await api.get("/notes");
    setNotes(res.data);
  };

  // Delete note
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      await api.delete(`/notes/${id}`);
      fetchNotes();
    }
  };

  // Edit note → navigate to edit page
  const handleEdit = (note) => {
    navigate(`/edit/${note._id}`, { state: note });
  };

  return (
    <div className="container">
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>📚 My Notes</h2>
      {notes.length === 0 ? (
        <p style={{ textAlign: "center", color: "gray" }}>
          No notes available. Add one!
        </p>
      ) : (
        <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}>
          {notes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
}
