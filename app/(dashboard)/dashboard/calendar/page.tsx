import { CalendarBoard } from "@/components/dashboard/calendar-board";
import { getDashboardSnapshot } from "@/lib/data";

export default async function CalendarPage() {
  const snapshot = await getDashboardSnapshot();

  return (
    <div className="space-y-2">
      <h1 className="font-[var(--font-heading)] text-3xl font-semibold text-white">Calendario</h1>
      <p className="text-sm text-muted-foreground">Vista enfocada en eventos, tareas y detalle por día.</p>
      <div className="pt-4">
        <CalendarBoard snapshot={snapshot} />
      </div>
    </div>
  );
}
