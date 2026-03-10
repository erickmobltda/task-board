import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  closestCenter,
} from "@dnd-kit/core";
import { useStore } from "@tanstack/react-store";
import { motion } from "framer-motion";
import { KanbanColumn } from "@/components/kanban-column";
import { KanbanCard } from "@/components/kanban-card";
import {
  tasksStore,
  moveTask,
  getTasksByColumn,
  type Column,
  type Task,
} from "@/lib/stores/tasks-store";

const COLUMNS: {
  id: Column;
  label: string;
  accentColor: string;
  headerBg: string;
  countBadgeBg: string;
}[] = [
  {
    id: "todo",
    label: "A Fazer",
    accentColor: "bg-slate-400",
    headerBg: "bg-slate-50 dark:bg-slate-900/30",
    countBadgeBg: "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200",
  },
  {
    id: "doing",
    label: "Em Progresso",
    accentColor: "bg-violet-500",
    headerBg: "bg-violet-50 dark:bg-violet-900/20",
    countBadgeBg: "bg-violet-100 text-violet-700 dark:bg-violet-800 dark:text-violet-200",
  },
  {
    id: "done",
    label: "Concluído",
    accentColor: "bg-emerald-500",
    headerBg: "bg-emerald-50 dark:bg-emerald-900/20",
    countBadgeBg: "bg-emerald-100 text-emerald-700 dark:bg-emerald-800 dark:text-emerald-200",
  },
];

export function KanbanBoard() {
  const { tasks } = useStore(tasksStore);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } })
  );

  function handleDragStart(event: DragStartEvent) {
    const task = event.active.data.current?.task as Task | undefined;
    setActiveTask(task ?? null);
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const taskId = active.id as string;
    const targetColumn = over.id as Column;

    if (["todo", "doing", "done"].includes(targetColumn)) {
      moveTask(taskId, targetColumn);
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <motion.div
        className="flex gap-5 overflow-x-auto pb-6 px-1"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {COLUMNS.map((col) => (
          <KanbanColumn
            key={col.id}
            column={col.id}
            label={col.label}
            tasks={getTasksByColumn(col.id, tasks)}
            accentColor={col.accentColor}
            headerBg={col.headerBg}
            countBadgeBg={col.countBadgeBg}
          />
        ))}
      </motion.div>

      <DragOverlay>
        {activeTask ? (
          <div className="rotate-2 scale-105 opacity-90">
            <KanbanCard task={activeTask} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
