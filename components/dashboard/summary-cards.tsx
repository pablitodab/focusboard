import { CheckCheck, Flame, ListTodo, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function SummaryCards({
  metrics
}: {
  metrics: {
    completedTasksToday: number;
    completedHabitsToday: number;
    weeklyProgress: number;
    currentStreak: number;
  };
}) {
  const cards = [
    {
      title: "Tareas completadas hoy",
      value: metrics.completedTasksToday,
      icon: ListTodo
    },
    {
      title: "Hábitos completados",
      value: metrics.completedHabitsToday,
      icon: CheckCheck
    },
    {
      title: "Progreso semanal",
      value: `${metrics.weeklyProgress}%`,
      icon: Target
    },
    {
      title: "Streak actual",
      value: `${metrics.currentStreak} días`,
      icon: Flame
    }
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">{card.title}</p>
              <p className="mt-2 text-2xl font-semibold text-white">{card.value}</p>
            </div>
            <div className="rounded-2xl bg-teal-400/10 p-3 text-teal-200">
              <card.icon className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
