import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api";

export default function EditNote() {
  const location = useLocation();
  const navigate = useNavigate();
  const { _id, title: oldTitle, content: oldContent } = location.state || {};

  const [title, setTitle] = useState(oldTitle || "");
  const [content, setContent] = useState(oldContent || "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.put(`/notes/${_id}`, { title, content });
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>Edit Note</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Content"
          rows="5"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit">Update Note</button>
      </form>
    </div>
  );
}
