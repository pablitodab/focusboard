"use client";

import { useMemo, useState } from "react";
import { addDays, format, startOfWeek, subWeeks } from "date-fns";
import { Plus } from "lucide-react";
import { logHabit } from "@/app/(dashboard)/dashboard/actions";
import { HabitForm } from "@/components/dashboard/habit-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import type { DashboardSnapshot } from "@/lib/types";
import { percentage } from "@/lib/utils";

export function HabitsBoard({ snapshot }: { snapshot: DashboardSnapshot }) {
  const [selectedHabit, setSelectedHabit] = useState<string | null>(null);

  const heatmap = useMemo(() => {
    const origin = startOfWeek(subWeeks(new Date(), 10), { weekStartsOn: 1 });
    return Array.from({ length: 70 }).map((_, index) => {
      const day = addDays(origin, index);
      const count = snapshot.habitLogs.filter((log) => log.completed_at.startsWith(format(day, "yyyy-MM-dd"))).length;
      return { day, count };
    });
  }, [snapshot.habitLogs]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-[var(--font-heading)] text-2xl font-semibold text-white">Hábitos diarios</h2>
          <p className="text-sm text-muted-foreground">Streaks, cumplimiento y un heatmap tipo GitHub.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nuevo hábito
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nuevo hábito</DialogTitle>
              <DialogDescription>Configura icono, color y frecuencia.</DialogDescription>
            </DialogHeader>
            <HabitForm />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardHeader>
            <CardTitle>Rutina de hoy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {snapshot.habits.map((habit) => {
              const completions = snapshot.habitLogs.filter((log) => log.habit_id === habit.id).length;
              const rate = percentage(completions, 30);
              return (
                <div key={habit.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: habit.color }} />
                        <p className="font-medium text-white">{habit.name}</p>
                        <Badge>{habit.frequency}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Cumplimiento estimado {rate}%</p>
                    </div>
                    <Button onClick={async () => {
                      setSelectedHabit(habit.id);
                      await logHabit(habit.id);
                      setSelectedHabit(null);
                    }}>
                      {selectedHabit === habit.id ? "Guardando..." : "Completar"}
                    </Button>
                  </div>
                  <div className="mt-4 space-y-2">
                    <Progress value={rate} indicatorClassName="bg-[linear-gradient(90deg,#2dd4bf,#60a5fa)]" />
                    <p className="text-xs text-muted-foreground">{completions} registros recientes</p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Heatmap</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {heatmap.map((entry) => (
                <div
                  key={entry.day.toISOString()}
                  className="aspect-square rounded-md border border-white/5"
                  style={{
                    background:
                      entry.count === 0
                        ? "rgba(255,255,255,0.04)"
                        : entry.count === 1
                          ? "rgba(45,212,191,0.28)"
                          : entry.count === 2
                            ? "rgba(45,212,191,0.48)"
                            : "rgba(45,212,191,0.9)"
                  }}
                  title={`${format(entry.day, "dd MMM")}: ${entry.count}`}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
