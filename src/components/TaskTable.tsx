"use client";

import React from "react";
import { useTasks, TaskStatus } from "@/context/TasksContext";

export default function TaskTable() {
  const { tasks, updateStatus, deleteTask } = useTasks();

  const handleChange = (id: number, value: string) => {
    updateStatus(id, value as TaskStatus);
  };

  return (
    <div style={{ width: "100%", maxWidth: 900 }}>
      <h3 style={{ marginBottom: 8 }}>Lista de tareas</h3>
      <div style={{ overflowX: "auto", border: "1px solid #1b3b7bff", borderRadius: 8 }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#0d3054ff" }}>
            <tr>
              <th style={th}>ID</th>
              <th style={th}>Título</th>
              <th style={th}>Descripción</th>
              <th style={th}>Estado</th>
              <th style={th}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ padding: 12, textAlign: "center" }}>
                  No hay tareas. Agrega una con el formulario.
                </td>
              </tr>
            ) : (
              tasks.map((t) => (
                <tr key={t.id}>
                  <td style={td}>{t.id}</td>
                  <td style={td}>{t.title}</td>
                  <td style={td}>{t.description}</td>
                  <td style={td}>
                    <select
                      value={t.status}
                      onChange={(e) => handleChange(t.id, e.target.value)}
                      style={{ padding: 6 }}
                    >
                      <option>Pendiente</option>
                      <option>En Proceso</option>
                      <option>Completada</option>
                    </select>
                  </td>
                  <td style={td}>
                    <button
                      onClick={() => deleteTask(t.id)}
                      style={{
                        padding: "6px 10px",
                        background: "#ef4444",
                        color: "#ffffffff",
                        border: "none",
                        borderRadius: 6,
                        cursor: "pointer",
                      }}
                      title="Eliminar"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const th: React.CSSProperties = {
  textAlign: "left",
  padding: 12,
  borderBottom: "1px solid #e1881cff",
  fontWeight: 600,
  fontSize: 14,
};

const td: React.CSSProperties = {
  padding: 12,
  borderBottom: "1px solid #ee6013ff",
  verticalAlign: "top",
};
