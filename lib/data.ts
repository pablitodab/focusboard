import { endOfWeek, formatISO, isSameDay, startOfDay, startOfWeek, subDays } from "date-fns";
import { createClient } from "@/lib/supabase/server";
import type { DashboardSnapshot, Database } from "@/lib/types";
import { percentage } from "@/lib/utils";

type TaskRow = Database["public"]["Tables"]["tasks"]["Row"];
type HabitRow = Database["public"]["Tables"]["habits"]["Row"];
type HabitLogRow = Database["public"]["Tables"]["habit_logs"]["Row"];
type GoalRow = Database["public"]["Tables"]["weekly_goals"]["Row"];
type EventRow = Database["public"]["Tables"]["events"]["Row"];

export async function getDashboardSnapshot(): Promise<DashboardSnapshot> {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      tasksToday: [],
      allTasks: [],
      habits: [],
      habitLogs: [],
      goals: [],
      events: [],
      metrics: {
        completedTasksToday: 0,
        completedHabitsToday: 0,
        weeklyProgress: 0,
        currentStreak: 0
      }
    };
  }

  const today = new Date();
  const weekStart = startOfWeek(today, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 });

  const [tasksResult, habitsResult, logsResult, goalsResult, eventsResult] = await Promise.all([
    supabase.from("tasks").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
    supabase.from("habits").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
    supabase
      .from("habit_logs")
      .select("*")
      .gte("completed_at", formatISO(subDays(today, 120)))
      .order("completed_at", { ascending: false }),
    supabase.from("weekly_goals").select("*").eq("user_id", user.id).order("deadline", { ascending: true }),
    supabase
      .from("events")
      .select("*")
      .eq("user_id", user.id)
      .gte("start_date", formatISO(weekStart))
      .lte("start_date", formatISO(weekEnd))
      .order("start_date", { ascending: true })
  ]);

  const allTasks = (tasksResult.data ?? []) as TaskRow[];
  const habits = (habitsResult.data ?? []) as HabitRow[];
  const habitLogs = (logsResult.data ?? []) as HabitLogRow[];
  const goals = (goalsResult.data ?? []) as GoalRow[];
  const events = (eventsResult.data ?? []) as EventRow[];

  const tasksToday = allTasks.filter(
    (task) => task.due_date && isSameDay(new Date(task.due_date), today)
  );

  const completedTasksToday = tasksToday.filter((task) => task.completed).length;
  const completedHabitsToday = habitLogs.filter((log) => isSameDay(new Date(log.completed_at), today)).length;
  const weeklyProgress = goals.length
    ? Math.round(goals.reduce((sum, goal) => sum + goal.progress, 0) / goals.length)
    : percentage(allTasks.filter((task) => task.completed).length, Math.max(allTasks.length, 1));

  return {
    tasksToday,
    allTasks,
    habits,
    habitLogs,
    goals,
    events,
    metrics: {
      completedTasksToday,
      completedHabitsToday,
      weeklyProgress,
      currentStreak: calculateStreak(habitLogs)
    }
  };
}

function calculateStreak(logs: HabitLogRow[]) {
  if (!logs.length) return 0;

  const uniqueDays = Array.from(
    new Set(logs.map((entry) => startOfDay(new Date(entry.completed_at)).toISOString()))
  )
    .map((value) => new Date(value))
    .sort((a, b) => b.getTime() - a.getTime());

  let streak = 0;
  let cursor = startOfDay(new Date());

  for (const day of uniqueDays) {
    if (isSameDay(day, cursor)) {
      streak += 1;
      cursor = subDays(cursor, 1);
      continue;
    }

    if (isSameDay(day, subDays(cursor, 1)) && streak === 0) {
      streak += 1;
      cursor = day;
      continue;
    }

    break;
  }

  return streak;
}
