import { useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";
import { GripVertical, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { TaskModal } from "@/components/task-modal";
import { deleteTask, type Task, type Priority } from "@/lib/stores/tasks-store";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface KanbanCardProps {
  task: Task;
}

const priorityLabels: Record<Priority, string> = {
  baixa: "Baixa",
  media: "Média",
  alta: "Alta",
};

const priorityVariants: Record<Priority, "baixa" | "media" | "alta"> = {
  baixa: "baixa",
  media: "media",
  alta: "alta",
};

const priorityDotColors: Record<Priority, string> = {
  alta: "bg-red-500",
  media: "bg-amber-500",
  baixa: "bg-green-500",
};

export function KanbanCard({ task }: KanbanCardProps) {
  const [editOpen, setEditOpen] = useState(false);

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
    data: { task },
  });

  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined;

  function handleDelete() {
    deleteTask(task.id);
    toast.success("Tarefa removida.");
  }

  return (
    <>
      <motion.div
        ref={setNodeRef}
        style={style}
        layout
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: isDragging ? 0.5 : 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.15 }}
        className={cn(
          "group relative rounded-lg border bg-card p-3.5 shadow-sm hover:shadow-md transition-shadow",
          isDragging && "cursor-grabbing ring-2 ring-primary/40"
        )}
      >
        {/* Drag handle */}
        <div
          {...attributes}
          {...listeners}
          className="absolute left-2 top-1/2 -translate-y-1/2 cursor-grab opacity-0 group-hover:opacity-40 hover:!opacity-70 transition-opacity"
        >
          <GripVertical className="size-4 text-muted-foreground" />
        </div>

        <div className="pl-4">
          {/* Priority badge */}
          <div className="flex items-center justify-between mb-2">
            <Badge variant={priorityVariants[task.priority]} className="gap-1 text-[10px]">
              <span className={cn("size-1.5 rounded-full", priorityDotColors[task.priority])} />
              {priorityLabels[task.priority]}
            </Badge>

            {/* Action buttons */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-6"
                    onClick={() => setEditOpen(true)}
                  >
                    <Pencil className="size-3" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Editar</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-6 text-destructive hover:text-destructive"
                    onClick={handleDelete}
                  >
                    <Trash2 className="size-3" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Deletar</TooltipContent>
              </Tooltip>
            </div>
          </div>

          {/* Title */}
          <p className="text-sm font-medium leading-snug text-card-foreground mb-1">
            {task.title}
          </p>

          {/* Description */}
          {task.description && (
            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
              {task.description}
            </p>
          )}
        </div>
      </motion.div>

      <TaskModal open={editOpen} onClose={() => setEditOpen(false)} task={task} />
    </>
  );
}
