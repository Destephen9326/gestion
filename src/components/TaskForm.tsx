"use client";

import React, { useState } from "react";
import { useTasks, TaskStatus } from "@/context/TasksContext";

export default function TaskForm() {
  const { addTask } = useTasks();

  // estados locales del formulario
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  // si quieres que el usuario elija estado desde el inicio:
  const [status, setStatus] = useState<TaskStatus>("Pendiente");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return; // validación simple

    addTask(title.trim(), description.trim(), status);

    // limpiar formulario
    setTitle("");
    setDescription("");
    setStatus("Pendiente");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gap: 8,
        padding: 16,
        border: "1px solid #0fb86fff",
        borderRadius: 8,
        maxWidth: 600,
        width: "100%",
        background: "#39d6e1ff",
      }}
    >
      <h3 style={{ margin: 0 }}>Agregar nueva tarea</h3>

      <label>
        Título
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej: Hacer ejercicio"
          style={{ width: "100%", padding: 8, marginTop: 4 }}
        />
      </label>

      <label>
        Descripción
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Detalles de la tarea..."
          style={{ width: "100%", padding: 8, marginTop: 4 }}
          rows={3}
        />
      </label>

      <label>
        Estado inicial
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as TaskStatus)}
          style={{ width: "100%", padding: 8, marginTop: 4 }}
        >
          <option>Pendiente</option>
          <option>En Proceso</option>
          <option>Completada</option>
        </select>
      </label>

      <button
        type="submit"
        style={{
          padding: "10px 14px",
          background: "#0070f3",
          color: "#fff",
          border: "none",
          borderRadius: 6,
          cursor: "pointer",
          marginTop: 8,
        }}
      >
        Guardar
      </button>
    </form>
  );
}
