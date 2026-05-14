"use client";

import { useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { upsertEvent } from "@/app/(dashboard)/dashboard/actions";
import { eventSchema } from "@/lib/schemas";
import type { Database } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/form-message";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type EventValues = z.infer<typeof eventSchema>;

export function EventForm({
  event,
  onSuccess
}: {
  event?: Database["public"]["Tables"]["events"]["Row"];
  onSuccess?: () => void;
}) {
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<EventValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: event?.title ?? "",
      startDate: event?.start_date?.slice(0, 16) ?? "",
      endDate: event?.end_date?.slice(0, 16) ?? ""
    }
  });

  const onSubmit = handleSubmit((values) => {
    startTransition(async () => {
      const formData = new FormData();
      if (event?.id) formData.set("id", event.id);
      Object.entries(values).forEach(([key, value]) => formData.set(key, value));
      await upsertEvent(formData);
      onSuccess?.();
    });
  });

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="event-title">Título</Label>
        <Input id="event-title" {...register("title")} />
        <FormMessage message={errors.title?.message} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="event-start">Inicio</Label>
        <Input id="event-start" type="datetime-local" {...register("startDate")} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="event-end">Fin</Label>
        <Input id="event-end" type="datetime-local" {...register("endDate")} />
      </div>
      <Button className="w-full" type="submit" disabled={isPending}>
        {isPending ? "Guardando..." : event ? "Actualizar evento" : "Crear evento"}
      </Button>
    </form>
  );
}
