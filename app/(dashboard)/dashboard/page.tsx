import { format } from "date-fns";
import { AnimatedPanel } from "@/components/dashboard/animated-panel";
import { ProductivityChart } from "@/components/dashboard/productivity-chart";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getDashboardSnapshot } from "@/lib/data";

export default async function DashboardPage() {
  const snapshot = await getDashboardSnapshot();

  return (
    <div className="space-y-6">
      <AnimatedPanel className="space-y-2">
        <p className="text-sm uppercase tracking-[0.32em] text-teal-200">Dashboard</p>
        <h1 className="font-[var(--font-heading)] text-3xl font-semibold text-white sm:text-4xl">
          Enfoque claro para hoy y esta semana.
        </h1>
        <p className="text-sm text-muted-foreground">
          Tareas, hábitos, calendario y objetivos reunidos en una sola vista.
        </p>
      </AnimatedPanel>

      <AnimatedPanel delay={0.05}>
        <SummaryCards metrics={snapshot.metrics} />
      </AnimatedPanel>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <AnimatedPanel delay={0.1}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Gráfica de productividad</CardTitle>
            </CardHeader>
            <CardContent>
              <ProductivityChart snapshot={snapshot} />
            </CardContent>
          </Card>
        </AnimatedPanel>

        <AnimatedPanel delay={0.15}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Objetivos semanales</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {snapshot.goals.slice(0, 3).map((goal) => (
                <div key={goal.id} className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium text-white">{goal.title}</p>
                    <Badge>{goal.status}</Badge>
                  </div>
                  <Progress value={goal.progress} />
                  <p className="text-xs text-muted-foreground">
                    {goal.deadline ? `Fecha objetivo: ${format(new Date(goal.deadline), "dd MMM")}` : "Sin fecha límite"}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </AnimatedPanel>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr_360px]">
        <AnimatedPanel delay={0.2}>
          <Card>
            <CardHeader>
              <CardTitle>Tareas de hoy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {snapshot.tasksToday.length ? (
                snapshot.tasksToday.map((task) => (
                  <div key={task.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-white">{task.title}</p>
                      <Badge>{task.priority}</Badge>
                    </div>
                    {task.description ? <p className="mt-2 text-sm text-muted-foreground">{task.description}</p> : null}
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No hay tareas con fecha límite para hoy.</p>
              )}
            </CardContent>
          </Card>
        </AnimatedPanel>

        <AnimatedPanel delay={0.25}>
          <Card>
            <CardHeader>
              <CardTitle>Hábitos de hoy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {snapshot.habits.length ? (
                snapshot.habits.map((habit) => (
                  <div key={habit.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div>
                      <p className="font-medium text-white">{habit.name}</p>
                      <p className="text-sm text-muted-foreground">{habit.frequency}</p>
                    </div>
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: habit.color }} />
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Aún no has creado hábitos.</p>
              )}
            </CardContent>
          </Card>
        </AnimatedPanel>

        <AnimatedPanel delay={0.3}>
          <Card>
            <CardHeader>
              <CardTitle>Mini calendario</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {snapshot.events.length ? (
                snapshot.events.slice(0, 5).map((event) => (
                  <div key={event.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="font-medium text-white">{event.title}</p>
                    <p className="text-sm text-muted-foreground">{format(new Date(event.start_date), "dd MMM · HH:mm")}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No hay eventos esta semana.</p>
              )}
            </CardContent>
          </Card>
        </AnimatedPanel>
      </div>
    </div>
  );
}
