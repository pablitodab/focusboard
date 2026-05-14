"use client";

import { useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { upsertHabit } from "@/app/(dashboard)/dashboard/actions";
import { habitSchema } from "@/lib/schemas";
import type { Database } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/form-message";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type HabitValues = z.infer<typeof habitSchema>;

export function HabitForm({
  habit,
  onSuccess
}: {
  habit?: Database["public"]["Tables"]["habits"]["Row"];
  onSuccess?: () => void;
}) {
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<HabitValues>({
    resolver: zodResolver(habitSchema),
    defaultValues: {
      name: habit?.name ?? "",
      color: habit?.color ?? "#2dd4bf",
      icon: habit?.icon ?? "Sparkles",
      frequency: habit?.frequency ?? "Diario"
    }
  });

  const onSubmit = handleSubmit((values) => {
    startTransition(async () => {
      const formData = new FormData();
      if (habit?.id) formData.set("id", habit.id);
      Object.entries(values).forEach(([key, value]) => formData.set(key, value));
      await upsertHabit(formData);
      onSuccess?.();
    });
  });

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="habit-name">Nombre</Label>
        <Input id="habit-name" {...register("name")} />
        <FormMessage message={errors.name?.message} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="habit-color">Color</Label>
          <Input id="habit-color" type="color" className="h-12" {...register("color")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="habit-icon">Icono</Label>
          <Input id="habit-icon" placeholder="Sparkles" {...register("icon")} />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="habit-frequency">Frecuencia</Label>
        <Input id="habit-frequency" placeholder="Diario / Lun-Vie / 3 veces por semana" {...register("frequency")} />
      </div>
      <Button className="w-full" type="submit" disabled={isPending}>
        {isPending ? "Guardando..." : habit ? "Actualizar hábito" : "Crear hábito"}
      </Button>
    </form>
  );
}
