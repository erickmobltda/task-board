import { Store } from "@tanstack/store";

export type Priority = "baixa" | "media" | "alta";
export type Column = "todo" | "doing" | "done";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  column: Column;
  createdAt: string;
  order: number;
}

interface TasksState {
  tasks: Task[];
}

const STORAGE_KEY = "task-board-v1";

function loadFromStorage(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultTasks();
    return JSON.parse(raw) as Task[];
  } catch {
    return getDefaultTasks();
  }
}

function getDefaultTasks(): Task[] {
  return [
    {
      id: crypto.randomUUID(),
      title: "Bem-vindo ao Task Board!",
      description: "Arraste os cards entre colunas ou clique para editar.",
      priority: "media",
      column: "todo",
      createdAt: new Date().toISOString(),
      order: 0,
    },
    {
      id: crypto.randomUUID(),
      title: "Criar novo card",
      description: 'Clique no botão "Nova Tarefa" para adicionar uma tarefa.',
      priority: "baixa",
      column: "todo",
      createdAt: new Date().toISOString(),
      order: 1,
    },
    {
      id: crypto.randomUUID(),
      title: "Organizar o projeto",
      description: "Defina prioridades e mova as tarefas conforme o andamento.",
      priority: "alta",
      column: "doing",
      createdAt: new Date().toISOString(),
      order: 0,
    },
  ];
}

export const tasksStore = new Store<TasksState>({
  tasks: loadFromStorage(),
});

tasksStore.subscribe(() => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasksStore.state.tasks));
  } catch {
    // storage unavailable
  }
});

export function addTask(data: Omit<Task, "id" | "createdAt" | "order">) {
  const columnTasks = tasksStore.state.tasks.filter((t) => t.column === data.column);
  const maxOrder = columnTasks.length > 0 ? Math.max(...columnTasks.map((t) => t.order)) + 1 : 0;

  const task: Task = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    order: maxOrder,
  };

  tasksStore.setState((s) => ({ tasks: [...s.tasks, task] }));
}

export function updateTask(id: string, data: Partial<Omit<Task, "id" | "createdAt">>) {
  tasksStore.setState((s) => ({
    tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...data } : t)),
  }));
}

export function deleteTask(id: string) {
  tasksStore.setState((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) }));
}

export function moveTask(taskId: string, targetColumn: Column) {
  const task = tasksStore.state.tasks.find((t) => t.id === taskId);
  if (!task || task.column === targetColumn) return;

  const columnTasks = tasksStore.state.tasks.filter((t) => t.column === targetColumn);
  const maxOrder = columnTasks.length > 0 ? Math.max(...columnTasks.map((t) => t.order)) + 1 : 0;

  tasksStore.setState((s) => ({
    tasks: s.tasks.map((t) =>
      t.id === taskId ? { ...t, column: targetColumn, order: maxOrder } : t
    ),
  }));
}

export function getTasksByColumn(column: Column, tasks: Task[]): Task[] {
  return tasks.filter((t) => t.column === column).sort((a, b) => a.order - b.order);
}
