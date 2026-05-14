"use client";

import { useMemo, useState, useTransition } from "react";
import { format } from "date-fns";
import { Plus, Search, Trash2 } from "lucide-react";
import { deleteTask, toggleTask } from "@/app/(dashboard)/dashboard/actions";
import { TaskForm } from "@/components/dashboard/task-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import type { Database } from "@/lib/types";
import { percentage } from "@/lib/utils";

export function TasksBoard({ tasks }: { tasks: Database["public"]["Tables"]["tasks"]["Row"][] }) {
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState("all");
  const [sort, setSort] = useState("due");
  const [isPending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const next = tasks
      .filter((task) => (priority === "all" ? true : task.priority === priority))
      .filter((task) => {
        const haystack = `${task.title} ${task.description ?? ""} ${(task.tags ?? []).join(" ")}`.toLowerCase();
        return haystack.includes(query.toLowerCase());
      })
      .sort((a, b) => {
        if (sort === "priority") return weight(b.priority) - weight(a.priority);
        if (!a.due_date) return 1;
        if (!b.due_date) return -1;
        return new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
      });

    return next;
  }, [priority, query, sort, tasks]);

  const progress = percentage(tasks.filter((task) => task.completed).length, Math.max(tasks.length, 1));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="relative sm:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" placeholder="Buscar por título, descripción o etiqueta..." value={query} onChange={(event) => setQuery(event.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <select className="rounded-xl border border-white/10 bg-white/5 px-3 text-sm" value={priority} onChange={(event) => setPriority(event.target.value)}>
              <option value="all">Todas</option>
              <option value="high">Alta</option>
              <option value="medium">Media</option>
              <option value="low">Baja</option>
            </select>
            <select className="rounded-xl border border-white/10 bg-white/5 px-3 text-sm" value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="due">Fecha</option>
              <option value="priority">Prioridad</option>
            </select>
          </div>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nueva tarea
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nueva tarea</DialogTitle>
              <DialogDescription>Añade una tarea con prioridad, etiquetas y fecha límite.</DialogDescription>
            </DialogHeader>
            <TaskForm />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <CardTitle>Progreso visual</CardTitle>
            <Badge>{progress}% completado</Badge>
          </div>
          <Progress value={progress} />
        </CardHeader>
        <CardContent className="space-y-3">
          {filtered.length ? (
            filtered.map((task) => (
              <div key={task.id} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-3">
                  <input
                    type="checkbox"
                    className="mt-1 h-5 w-5 rounded border-white/10 bg-white/5"
                    checked={task.completed}
                    onChange={(event) =>
                      startTransition(async () => {
                        await toggleTask(task.id, event.target.checked);
                      })
                    }
                  />
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium text-white">{task.title}</p>
                      <Badge
                        variant={
                          task.priority === "high" ? "danger" : task.priority === "medium" ? "warning" : "success"
                        }
                      >
                        {task.priority}
                      </Badge>
                      <Badge>{task.status}</Badge>
                    </div>
                    {task.description ? <p className="text-sm text-muted-foreground">{task.description}</p> : null}
                    <div className="flex flex-wrap gap-2">
                      {(task.tags ?? []).map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                      ))}
                    </div>
                    {task.due_date ? (
                      <p className="text-xs text-muted-foreground">Vence {format(new Date(task.due_date), "dd MMM yyyy")}</p>
                    ) : null}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  disabled={isPending}
                  onClick={() =>
                    startTransition(async () => {
                      await deleteTask(task.id);
                    })
                  }
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-muted-foreground">
              No hay tareas que coincidan con los filtros.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function weight(priority: string) {
  if (priority === "high") return 3;
  if (priority === "medium") return 2;
  return 1;
}
