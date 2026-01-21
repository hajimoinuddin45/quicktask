import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data || []);
    } catch (err) {
      setError("Failed to load tasks. Please login again.");
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    if (!title.trim()) return;

    try {
      await api.post("/tasks", { title, priority: "High" });
      setTitle("");
      loadTasks();
    } catch (err) {
      setError("Unable to add task");
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      loadTasks();
    } catch (err) {
      setError("Unable to delete task");
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  if (loading) {
    return <p style={{ padding: "40px" }}>Loading tasks...</p>;
  }

  return (
    <div style={{ padding: "40px" }}>
      <h2>My Tasks</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="New task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addTask} style={{ marginLeft: "10px" }}>
        Add
      </button>

      <hr />

      {tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        tasks.map((t) => (
          <div key={t._id} style={{ marginBottom: "10px" }}>
            <strong>{t.title}</strong> — {t.status}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => deleteTask(t._id)}
            >
              ❌
            </button>
          </div>
        ))
      )}
    </div>
  );
}
