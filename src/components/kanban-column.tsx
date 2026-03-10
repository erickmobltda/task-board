import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KanbanCard } from "@/components/kanban-card";
import { TaskModal } from "@/components/task-modal";
import { type Column, type Task } from "@/lib/stores/tasks-store";
import { cn } from "@/lib/utils";

interface KanbanColumnProps {
  column: Column;
  label: string;
  tasks: Task[];
  accentColor: string;
  headerBg: string;
  countBadgeBg: string;
}

export function KanbanColumn({
  column,
  label,
  tasks,
  accentColor,
  headerBg,
  countBadgeBg,
}: KanbanColumnProps) {
  const [addOpen, setAddOpen] = useState(false);

  const { setNodeRef, isOver } = useDroppable({ id: column });

  return (
    <>
      <div className="flex flex-col rounded-xl border bg-muted/30 min-h-[500px] w-full min-w-[280px] max-w-[340px]">
        {/* Column header */}
        <div className={cn("flex items-center justify-between px-4 py-3 rounded-t-xl border-b", headerBg)}>
          <div className="flex items-center gap-2">
            <span className={cn("size-2.5 rounded-full", accentColor)} />
            <h2 className="text-sm font-semibold text-foreground">{label}</h2>
            <span
              className={cn(
                "ml-1 flex size-5 items-center justify-center rounded-full text-[11px] font-bold",
                countBadgeBg
              )}
            >
              {tasks.length}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            onClick={() => setAddOpen(true)}
            aria-label={`Adicionar tarefa em ${label}`}
          >
            <Plus className="size-3.5" />
          </Button>
        </div>

        {/* Drop zone */}
        <div
          ref={setNodeRef}
          className={cn(
            "flex flex-col gap-2.5 p-3 flex-1 rounded-b-xl transition-colors",
            isOver && "bg-primary/5 ring-2 ring-inset ring-primary/20"
          )}
        >
          <AnimatePresence mode="popLayout">
            {tasks.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center gap-2 py-10 text-muted-foreground"
              >
                <div className="size-10 rounded-full border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
                  <Plus className="size-4 opacity-40" />
                </div>
                <p className="text-xs text-center">Nenhuma tarefa aqui.<br />Arraste ou clique em +</p>
              </motion.div>
            ) : (
              tasks.map((task) => <KanbanCard key={task.id} task={task} />)
            )}
          </AnimatePresence>
        </div>
      </div>

      <TaskModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        defaultColumn={column}
      />
    </>
  );
}
