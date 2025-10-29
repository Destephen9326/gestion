"use client";

import { TasksProvider } from "@/context/TasksContext";
import TaskForm from "@/components/TaskForm";
import TaskTable from "@/components/TaskTable";

export default function Page() {
  return (
    <TasksProvider>
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          alignItems: "center",
          padding: 24,
          background: "#08131fff",
        }}
      >
        <h1 style={{ margin: 0 }}>Gestor de Tareas (Context API)</h1>
        <p style={{ marginTop: 4, marginBottom: 16, color: "#334155" }}>
          Realizado por Luis Destephen.
        </p>

        <TaskForm />
        <TaskTable />
      </main>
    </TasksProvider>
  );
}
