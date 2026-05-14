"use client";

import { useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { upsertGoal } from "@/app/(dashboard)/dashboard/actions";
import { goalSchema } from "@/lib/schemas";
import type { Database } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/form-message";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type GoalValues = z.infer<typeof goalSchema>;

export function GoalForm({
  goal,
  onSuccess
}: {
  goal?: Database["public"]["Tables"]["weekly_goals"]["Row"];
  onSuccess?: () => void;
}) {
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<GoalValues>({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      title: goal?.title ?? "",
      description: goal?.description ?? "",
      progress: goal?.progress ?? 0,
      deadline: goal?.deadline?.slice(0, 10) ?? "",
      status: goal?.status ?? "active",
      subtasks: Array.isArray(goal?.subtasks)
        ? goal?.subtasks
            .map((subtask) => (typeof subtask === "object" && subtask && "title" in subtask ? String(subtask.title) : ""))
            .filter(Boolean)
            .join("\n")
        : ""
    }
  });

  const onSubmit = handleSubmit((values) => {
    startTransition(async () => {
      const formData = new FormData();
      if (goal?.id) formData.set("id", goal.id);
      Object.entries(values).forEach(([key, value]) => formData.set(key, String(value ?? "")));
      await upsertGoal(formData);
      onSuccess?.();
    });
  });

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="goal-title">Objetivo principal</Label>
        <Input id="goal-title" {...register("title")} />
        <FormMessage message={errors.title?.message} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="goal-description">Descripción</Label>
        <Textarea id="goal-description" {...register("description")} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="goal-progress">Progreso</Label>
          <Input id="goal-progress" type="number" min={0} max={100} {...register("progress")} />
        </div>
        <div className="space-y-2">
          <Label>Estado</Label>
          <Select defaultValue={goal?.status ?? "active"} onValueChange={(value) => setValue("status", value as GoalValues["status"])}>
            <SelectTrigger>
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="planned">Planificado</SelectItem>
              <SelectItem value="active">Activo</SelectItem>
              <SelectItem value="done">Completado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="goal-deadline">Fecha objetivo</Label>
        <Input id="goal-deadline" type="date" {...register("deadline")} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="goal-subtasks">Subtareas</Label>
        <Textarea id="goal-subtasks" placeholder="Una línea por subtarea" {...register("subtasks")} />
      </div>
      <Button className="w-full" type="submit" disabled={isPending}>
        {isPending ? "Guardando..." : goal ? "Actualizar objetivo" : "Crear objetivo"}
      </Button>
    </form>
  );
}
