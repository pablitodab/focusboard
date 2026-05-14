"use client";

import { useState } from "react";
import { format, isSameDay } from "date-fns";
import { DayPicker } from "react-day-picker";
import { Plus } from "lucide-react";
import { EventForm } from "@/components/dashboard/event-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { DashboardSnapshot } from "@/lib/types";

export function CalendarBoard({ snapshot }: { snapshot: DashboardSnapshot }) {
  const [selectedDay, setSelectedDay] = useState<Date | undefined>(new Date());

  const dayTasks = snapshot.allTasks.filter((task) => task.due_date && selectedDay && isSameDay(new Date(task.due_date), selectedDay));
  const dayEvents = snapshot.events.filter((event) => selectedDay && isSameDay(new Date(event.start_date), selectedDay));

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Vista mensual</CardTitle>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nuevo evento
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Nuevo evento</DialogTitle>
                <DialogDescription>Se sincroniza en tiempo real cuando actives Realtime en Supabase.</DialogDescription>
              </DialogHeader>
              <EventForm />
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent className="overflow-auto">
          <DayPicker
            mode="single"
            selected={selectedDay}
            onSelect={setSelectedDay}
            className="mx-auto"
            modifiers={{
              busy: [
                ...snapshot.events.map((event) => new Date(event.start_date)),
                ...snapshot.allTasks.filter((task) => task.due_date).map((task) => new Date(task.due_date!))
              ]
            }}
            modifiersClassNames={{
              busy: "bg-teal-400/15 rounded-full text-white"
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{selectedDay ? format(selectedDay, "dd MMMM yyyy") : "Selecciona un día"}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-white">Tareas del día</p>
              <Badge>{dayTasks.length}</Badge>
            </div>
            {dayTasks.length ? (
              dayTasks.map((task) => (
                <div key={task.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                  <p className="font-medium text-white">{task.title}</p>
                  <p className="text-sm text-muted-foreground">{task.status}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No hay tareas programadas.</p>
            )}
          </section>
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-white">Eventos</p>
              <Badge>{dayEvents.length}</Badge>
            </div>
            {dayEvents.length ? (
              dayEvents.map((event) => (
                <div key={event.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                  <p className="font-medium text-white">{event.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(event.start_date), "HH:mm")} - {format(new Date(event.end_date), "HH:mm")}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No hay eventos creados.</p>
            )}
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
