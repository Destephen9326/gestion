"use client";

import React, { createContext, useContext, useState } from "react";


export type TaskStatus = "Pendiente" | "En Proceso" | "Completada";

export interface Task {
  id: number;           
  title: string;         
  description: string;   
  status: TaskStatus;    
}


interface TasksContextValue {
  tasks: Task[];
  addTask: (title: string, description: string, status?: TaskStatus) => void;
  updateStatus: (id: number, status: TaskStatus) => void;
  deleteTask: (id: number) => void; 
}


const TasksContext = createContext<TasksContextValue | null>(null);


export function TasksProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([
    
    { id: 1, title: "Estudiar React", description: "Repasar hooks", status: "Pendiente" },
    { id: 2, title: "Hacer la compra", description: "Leche, pan, huevos", status: "En Proceso" },
  ]);

  const addTask: TasksContextValue["addTask"] = (title, description, status = "Pendiente") => {
    const newTask: Task = {
      id: Date.now(), 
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


export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks debe usarse dentro de <TasksProvider>");
  return ctx;
}
