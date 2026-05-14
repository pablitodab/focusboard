"use client";

import { useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { upsertTask } from "@/app/(dashboard)/dashboard/actions";
import { taskSchema } from "@/lib/schemas";
import type { Database } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/form-message";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type TaskValues = z.infer<typeof taskSchema>;

export function TaskForm({
  task,
  onSuccess
}: {
  task?: Database["public"]["Tables"]["tasks"]["Row"];
  onSuccess?: () => void;
}) {
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<TaskValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: task?.title ?? "",
      description: task?.description ?? "",
      priority: task?.priority ?? "medium",
      dueDate: task?.due_date?.slice(0, 10) ?? "",
      status: task?.status ?? "todo",
      tags: task?.tags?.join(", ") ?? ""
    }
  });

  const onSubmit = handleSubmit((values) => {
    startTransition(async () => {
      const formData = new FormData();
      if (task?.id) formData.set("id", task.id);
      formData.set("title", values.title);
      formData.set("description", values.description ?? "");
      formData.set("priority", values.priority);
      formData.set("dueDate", values.dueDate ?? "");
      formData.set("status", values.status);
      formData.set("tags", values.tags ?? "");
      await upsertTask(formData);
      onSuccess?.();
    });
  });

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="task-title">Título</Label>
        <Input id="task-title" {...register("title")} />
        <FormMessage message={errors.title?.message} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="task-description">Descripción</Label>
        <Textarea id="task-description" {...register("description")} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Prioridad</Label>
          <Select defaultValue={task?.priority ?? "medium"} onValueChange={(value) => setValue("priority", value as TaskValues["priority"])}>
            <SelectTrigger>
              <SelectValue placeholder="Selecciona prioridad" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Baja</SelectItem>
              <SelectItem value="medium">Media</SelectItem>
              <SelectItem value="high">Alta</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Estado</Label>
          <Select defaultValue={task?.status ?? "todo"} onValueChange={(value) => setValue("status", value as TaskValues["status"])}>
            <SelectTrigger>
              <SelectValue placeholder="Selecciona estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todo">Por hacer</SelectItem>
              <SelectItem value="in_progress">En progreso</SelectItem>
              <SelectItem value="done">Hecha</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="task-date">Fecha límite</Label>
          <Input id="task-date" type="date" {...register("dueDate")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="task-tags">Etiquetas</Label>
          <Input id="task-tags" placeholder="work, health" {...register("tags")} />
        </div>
      </div>
      <Button className="w-full" type="submit" disabled={isPending}>
        {isPending ? "Guardando..." : task ? "Actualizar tarea" : "Crear tarea"}
      </Button>
    </form>
  );
}
