"use client";
import { useState } from "react";

export default function NoteCard({ note, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await onUpdate(note._id, { title, content });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTitle(note.title);
    setContent(note.content);
    setIsEditing(false);
  };

  const colors = [
    { bg: "#FFE5E5", border: "#FF6B6B" },
    { bg: "#FFF4E5", border: "#FFA94D" },
    { bg: "#FFFDE5", border: "#FFD93D" },
    { bg: "#E5F8FF", border: "#4ECDC4" },
    { bg: "#F0E5FF", border: "#9B59B6" },
    { bg: "#FFE5F6", border: "#FF6B9D" },
  ];

  const colorIndex = Math.abs(note._id.charCodeAt(0) % colors.length);
  const cardColor = colors[colorIndex];

  if (isEditing) {
    return (
      <div style={{ ...styles.card, background: cardColor.bg, borderLeft: `5px solid ${cardColor.border}` }}>
        <form onSubmit={handleUpdate} style={styles.form}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={styles.editInput}
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            style={styles.editTextarea}
            rows="4"
          />
          <div style={styles.buttonGroup}>
            <button type="submit" style={styles.saveButton}>
              ✓ Save
            </button>
            <button type="button" onClick={handleCancel} style={styles.cancelButton}>
              ✕ Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div style={{ ...styles.card, background: cardColor.bg, borderLeft: `5px solid ${cardColor.border}` }}>
      <div style={styles.cardHeader}>
        <h3 style={styles.cardTitle}>{note.title}</h3>
        <div style={styles.actions}>
          <button
            onClick={() => setIsEditing(true)}
            style={styles.iconButton}
            title="Edit note"
          >
            ✏️
          </button>
          <button
            onClick={() => {
              if (window.confirm("Are you sure you want to delete this note?")) {
                onDelete(note._id);
              }
            }}
            style={styles.iconButton}
            title="Delete note"
          >
            🗑️
          </button>
        </div>
      </div>
      <p style={styles.cardContent}>{note.content}</p>
      <div style={styles.cardFooter}>
        <span style={styles.timestamp}>
          {new Date(note.createdAt || Date.now()).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
}

const styles = {
  card: {
    padding: "1.5rem",
    borderRadius: "15px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    minHeight: "200px",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "1rem",
  },
  cardTitle: {
    margin: "0",
    fontSize: "1.3rem",
    color: "#333",
    fontWeight: "600",
    flex: 1,
    wordWrap: "break-word",
  },
  actions: {
    display: "flex",
    gap: "0.5rem",
  },
  iconButton: {
    background: "rgba(255,255,255,0.7)",
    border: "none",
    borderRadius: "8px",
    padding: "0.4rem 0.6rem",
    fontSize: "1.1rem",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  cardContent: {
    margin: "0",
    color: "#555",
    lineHeight: "1.6",
    flex: 1,
    wordWrap: "break-word",
    whiteSpace: "pre-wrap",
  },
  cardFooter: {
    marginTop: "1rem",
    paddingTop: "1rem",
    borderTop: "1px solid rgba(0,0,0,0.1)",
  },
  timestamp: {
    fontSize: "0.85rem",
    color: "#888",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  editInput: {
    padding: "0.8rem",
    fontSize: "1.1rem",
    fontWeight: "600",
    border: "2px solid rgba(0,0,0,0.1)",
    borderRadius: "8px",
    outline: "none",
    background: "rgba(255,255,255,0.8)",
  },
  editTextarea: {
    padding: "0.8rem",
    fontSize: "1rem",
    border: "2px solid rgba(0,0,0,0.1)",
    borderRadius: "8px",
    outline: "none",
    fontFamily: "inherit",
    resize: "vertical",
    background: "rgba(255,255,255,0.8)",
  },
  buttonGroup: {
    display: "flex",
    gap: "0.5rem",
  },
  saveButton: {
    flex: 1,
    padding: "0.7rem",
    fontSize: "0.95rem",
    fontWeight: "600",
    background: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  cancelButton: {
    flex: 1,
    padding: "0.7rem",
    fontSize: "0.95rem",
    fontWeight: "600",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};