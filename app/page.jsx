// app/page.jsx
'use client';
import { useState, useEffect } from 'react';

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    const res = await fetch('/api/tasks');
    const data = await res.json();
    setTasks(data);
  }

  async function addTask(e) {
    e.preventDefault();
    if (!title) return;

    await fetch('/api/tasks', {
      method: 'POST',
      body: JSON.stringify({ title, description }),
    });

    setTitle('');
    setDescription('');
    fetchTasks();
  }

  return (
    <main style={{ padding: 40 }}>
      <h1>📝 To-Do List</h1>

      <form onSubmit={addTask} style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Judul tugas"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br />
        <textarea
          placeholder="Deskripsi tugas"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
        />
        <br />
        <button type="submit">Tambah Tugas</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task._id} style={{ marginBottom: 10 }}>
            <strong>{task.title}</strong>
            <p>{task.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
