import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useStore } from "@tanstack/react-store";
import { LayoutDashboard, Plus } from "lucide-react";
import { KanbanBoard } from "@/components/kanban-board";
import { TaskModal } from "@/components/task-modal";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { tasksStore } from "@/lib/stores/tasks-store";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const [newTaskOpen, setNewTaskOpen] = useState(false);
  const { tasks } = useStore(tasksStore);

  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((t) => t.column === "done").length;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 h-14 max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <LayoutDashboard className="size-4" />
            </div>
            <span className="text-base font-bold tracking-tight">Task Board</span>
            {totalTasks > 0 && (
              <span className="hidden sm:inline-flex items-center text-xs text-muted-foreground ml-2 gap-1">
                <span className="font-medium text-foreground">{doneTasks}</span>/{totalTasks} concluídas
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button size="sm" onClick={() => setNewTaskOpen(true)} className="gap-1.5">
              <Plus className="size-4" />
              Nova Tarefa
            </Button>
          </div>
        </div>
      </header>

      {/* Board */}
      <main className="flex-1 p-6 max-w-screen-2xl mx-auto w-full">
        <KanbanBoard />
      </main>

      <TaskModal open={newTaskOpen} onClose={() => setNewTaskOpen(false)} />
    </div>
  );
}
