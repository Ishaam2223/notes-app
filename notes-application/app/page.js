"use client";

import { useEffect, useState } from "react";
import AddNote from "./components/AddNote";
import NoteCard from "./components/NoteCard";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNotes() {
      try {
        const res = await fetch("/api/notes");
        if (!res.ok) throw new Error("Failed to fetch notes");
        const data = await res.json();
        setNotes(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchNotes();
  }, []);

  const handleAdd = (note) => setNotes([note, ...notes]);

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete note");
      setNotes(notes.filter((note) => note._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdate = async (id, updatedNote) => {
    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedNote),
      });
      if (!res.ok) throw new Error("Failed to update note");
      const updated = await res.json();
      setNotes(notes.map((note) => (note._id === id ? updated : note)));
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div style={styles.loading}>
        <div style={styles.spinner}></div>
        <p>Loading your notes...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📝 My Notes</h1>
        <p style={styles.subtitle}>Capture your thoughts and ideas</p>
      </div>
      
      <AddNote onAdd={handleAdd} />
      
      {notes.length === 0 ? (
        <div style={styles.emptyState}>
          <span style={styles.emptyIcon}>📭</span>
          <p style={styles.emptyText}>No notes yet. Create your first note above!</p>
        </div>
      ) : (
        <div style={styles.notesGrid}>
          {notes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "2rem",
  },
  header: {
    textAlign: "center",
    marginBottom: "2rem",
    color: "white",
  },
  title: {
    fontSize: "3rem",
    margin: "0",
    textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
  },
  subtitle: {
    fontSize: "1.2rem",
    opacity: "0.9",
    margin: "0.5rem 0 0 0",
  },
  loading: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    fontSize: "1.2rem",
  },
  spinner: {
    width: "50px",
    height: "50px",
    border: "5px solid rgba(255,255,255,0.3)",
    borderTop: "5px solid white",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    marginBottom: "1rem",
  },
  emptyState: {
    textAlign: "center",
    padding: "4rem 2rem",
    background: "rgba(255,255,255,0.9)",
    borderRadius: "20px",
    maxWidth: "500px",
    margin: "2rem auto",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  emptyIcon: {
    fontSize: "4rem",
    display: "block",
    marginBottom: "1rem",
  },
  emptyText: {
    fontSize: "1.2rem",
    color: "#666",
    margin: "0",
  },
  notesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "1.5rem",
    maxWidth: "1200px",
    margin: "0 auto",
  },
};
