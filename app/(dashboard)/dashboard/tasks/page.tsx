import { TasksBoard } from "@/components/dashboard/tasks-board";
import { getDashboardSnapshot } from "@/lib/data";

export default async function TasksPage() {
  const snapshot = await getDashboardSnapshot();

  return (
    <div className="space-y-2">
      <h1 className="font-[var(--font-heading)] text-3xl font-semibold text-white">Tareas</h1>
      <p className="text-sm text-muted-foreground">CRUD completo, búsqueda, filtros y progreso visual.</p>
      <div className="pt-4">
        <TasksBoard tasks={snapshot.allTasks} />
      </div>
    </div>
  );
}
