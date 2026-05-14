"use client";

import { Plus } from "lucide-react";
import { GoalForm } from "@/components/dashboard/goal-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import type { Database } from "@/lib/types";

export function GoalsBoard({ goals }: { goals: Database["public"]["Tables"]["weekly_goals"]["Row"][] }) {
  const completed = goals.filter((goal) => goal.status === "done").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-[var(--font-heading)] text-2xl font-semibold text-white">Objetivos semanales</h2>
          <p className="text-sm text-muted-foreground">Métricas, progreso y resumen de ejecución.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nuevo objetivo
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nuevo objetivo</DialogTitle>
              <DialogDescription>Define el objetivo principal y sus subtareas.</DialogDescription>
            </DialogHeader>
            <GoalForm />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Objetivos activos</p>
            <p className="mt-2 text-3xl font-semibold text-white">{goals.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Completados</p>
            <p className="mt-2 text-3xl font-semibold text-white">{completed}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Resumen automático</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              {completed > 0
                ? `Has cerrado ${completed} objetivo${completed > 1 ? "s" : ""} esta semana y mantienes tracción real.`
                : "Empieza por un objetivo prioritario y desglósalo en subtareas concretas."}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {goals.map((goal) => (
          <Card key={goal.id}>
            <CardHeader className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <CardTitle>{goal.title}</CardTitle>
                <Badge>{goal.status}</Badge>
              </div>
              <Progress value={goal.progress} />
            </CardHeader>
            <CardContent className="space-y-4">
              {goal.description ? <p className="text-sm text-muted-foreground">{goal.description}</p> : null}
              <p className="text-sm text-white">{goal.progress}% completado</p>
              {Array.isArray(goal.subtasks) && goal.subtasks.length ? (
                <div className="space-y-2">
                  {goal.subtasks.map((subtask, index) => (
                    <div key={`${goal.id}-${index}`} className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-300">
                      {typeof subtask === "object" && subtask && "title" in subtask ? String(subtask.title) : "Subtarea"}
                    </div>
                  ))}
                </div>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
