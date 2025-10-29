"use client";

import React, { createContext, useContext, useState } from "react";

// 1) Tipos básicos
export type TaskStatus = "Pendiente" | "En Proceso" | "Completada";

export interface Task {
  id: number;            // autogenerado
  title: string;         // título
  description: string;   // descripción
  status: TaskStatus;    // estado
}

// 2) Qué funciones expondrá el contexto
interface TasksContextValue {
  tasks: Task[];
  addTask: (title: string, description: string, status?: TaskStatus) => void;
  updateStatus: (id: number, status: TaskStatus) => void;
  deleteTask: (id: number) => void; // opcional
}

// 3) Contexto
const TasksContext = createContext<TasksContextValue | null>(null);

// 4) Provider (maneja el estado con useState)
export function TasksProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([
    // Unas tareas de ejemplo para que se vea algo al inicio
    { id: 1, title: "Estudiar React", description: "Repasar hooks", status: "Pendiente" },
    { id: 2, title: "Hacer la compra", description: "Leche, pan, huevos", status: "En Proceso" },
  ]);

  const addTask: TasksContextValue["addTask"] = (title, description, status = "Pendiente") => {
    const newTask: Task = {
      id: Date.now(), // autogenerado simple
      title,
      description,
      status,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const updateStatus: TasksContextValue["updateStatus"] = (id, status) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
  };

  const deleteTask: TasksContextValue["deleteTask"] = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const value: TasksContextValue = { tasks, addTask, updateStatus, deleteTask };
  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

// 5) Hook de conveniencia para usar el contexto
export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks debe usarse dentro de <TasksProvider>");
  return ctx;
}
