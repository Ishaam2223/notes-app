"use client";
import { useState } from "react";

export default function AddNote({ onAdd }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      if (!res.ok) throw new Error("Failed to add note");
      const newNote = await res.json();
      onAdd(newNote);
      setTitle("");
      setContent("");
      setIsExpanded(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="✨ Note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          required
          style={styles.input}
        />
        {isExpanded && (
          <textarea
            placeholder="Write your note content here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            style={styles.textarea}
            rows="4"
          />
        )}
        {isExpanded && (
          <div style={styles.buttonGroup}>
            <button type="submit" style={styles.addButton}>
              ✓ Add Note
            </button>
            <button
              type="button"
              onClick={() => {
                setIsExpanded(false);
                setTitle("");
                setContent("");
              }}
              style={styles.cancelButton}
            >
              ✕ Cancel
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "0 auto 2rem auto",
  },
  form: {
    background: "white",
    borderRadius: "15px",
    padding: "1.5rem",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  input: {
    width: "100%",
    padding: "1rem",
    fontSize: "1.1rem",
    border: "2px solid #e0e0e0",
    borderRadius: "10px",
    outline: "none",
    transition: "all 0.3s ease",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    padding: "1rem",
    fontSize: "1rem",
    border: "2px solid #e0e0e0",
    borderRadius: "10px",
    outline: "none",
    marginTop: "1rem",
    fontFamily: "inherit",
    resize: "vertical",
    transition: "all 0.3s ease",
    boxSizing: "border-box",
  },
  buttonGroup: {
    display: "flex",
    gap: "1rem",
    marginTop: "1rem",
  },
  addButton: {
    flex: 1,
    padding: "0.8rem 1.5rem",
    fontSize: "1rem",
    fontWeight: "600",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
  },
  cancelButton: {
    padding: "0.8rem 1.5rem",
    fontSize: "1rem",
    fontWeight: "600",
    background: "#f5f5f5",
    color: "#666",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
};