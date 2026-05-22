import React, { useEffect, useState } from "react";
import "./App.css";

const API = "/api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [health, setHealth] = useState(null);

  useEffect(() => {
    fetchTasks();
    fetchHealth();
  }, []);

  async function fetchHealth() {
    try {
      const res = await fetch(`${API}/health`);
      const data = await res.json();
      setHealth(data);
    } catch {
      setHealth(null);
    }
  }

  async function fetchTasks() {
    try {
      setLoading(true);
      const res = await fetch(`${API}/tasks`);
      if (!res.ok) throw new Error("Failed to fetch");
      setTasks(await res.json());
      setError(null);
    } catch (e) {
      setError("Could not reach the backend. Is Docker running?");
    } finally {
      setLoading(false);
    }
  }

  async function addTask(e) {
    e.preventDefault();
    if (!input.trim()) return;
    const res = await fetch(`${API}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: input }),
    });
    if (res.ok) {
      const task = await res.json();
      setTasks((prev) => [...prev, task]);
      setInput("");
    }
  }

  async function toggleTask(id) {
    const res = await fetch(`${API}/tasks/${id}`, { method: "PATCH" });
    if (res.ok) {
      const updated = await res.json();
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    }
  }

  async function deleteTask(id) {
    const res = await fetch(`${API}/tasks/${id}`, { method: "DELETE" });
    if (res.ok) setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const done = tasks.filter((t) => t.done).length;

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">⬡</span>
            <span className="logo-text">DOCKER<span className="logo-accent">TASKS</span></span>
          </div>
          <div className={`health-badge ${health ? "online" : "offline"}`}>
            <span className="health-dot" />
            {health ? `API UP · ${Math.round(health.uptime)}s` : "API DOWN"}
          </div>
        </div>
      </header>

      <main className="main">
        <div className="hero">
          <p className="hero-label">// full-stack · dockerized · multi-container</p>
          <h1 className="hero-title">Task Manager</h1>
          <p className="hero-sub">React + Node.js, containerized with Docker Compose</p>
        </div>

        <div className="card">
          <form className="form" onSubmit={addTask}>
            <input
              className="input"
              type="text"
              placeholder="New task..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="btn-add" type="submit">Add</button>
          </form>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <div className="card task-list-card">
          <div className="list-header">
            <span className="list-title">Tasks</span>
            <span className="list-count">{done}/{tasks.length} done</span>
          </div>

          {loading ? (
            <div className="empty-state">Loading...</div>
          ) : tasks.length === 0 ? (
            <div className="empty-state">No tasks yet. Add one above.</div>
          ) : (
            <ul className="task-list">
              {tasks.map((task) => (
                <li key={task.id} className={`task-item ${task.done ? "done" : ""}`}>
                  <button className="check-btn" onClick={() => toggleTask(task.id)}>
                    {task.done ? "✓" : ""}
                  </button>
                  <span className="task-title">{task.title}</span>
                  <button className="delete-btn" onClick={() => deleteTask(task.id)}>✕</button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="stack-info">
          <div className="stack-badge">React 18</div>
          <div className="stack-sep">→</div>
          <div className="stack-badge">Node.js / Express</div>
          <div className="stack-sep">→</div>
          <div className="stack-badge">Docker Compose</div>
        </div>
      </main>
    </div>
  );
}

export default App;
