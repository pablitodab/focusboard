"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { eventSchema, goalSchema, habitSchema, taskSchema } from "@/lib/schemas";
import type { Database } from "@/lib/types";

type TaskInsert = Database["public"]["Tables"]["tasks"]["Insert"];
type HabitInsert = Database["public"]["Tables"]["habits"]["Insert"];
type HabitLogInsert = Database["public"]["Tables"]["habit_logs"]["Insert"];
type GoalInsert = Database["public"]["Tables"]["weekly_goals"]["Insert"];
type EventInsert = Database["public"]["Tables"]["events"]["Insert"];

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Sesion no valida.");
  }

  return { supabase, user };
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
}

export async function upsertTask(formData: FormData) {
  const { supabase, user } = await requireUser();
  const payload = taskSchema.parse({
    title: formData.get("title"),
    description: formData.get("description"),
    priority: formData.get("priority"),
    dueDate: formData.get("dueDate"),
    status: formData.get("status"),
    tags: formData.get("tags")
  });

  const id = formData.get("id")?.toString();
  const values: TaskInsert = {
    user_id: user.id,
    title: payload.title,
    description: payload.description || null,
    priority: payload.priority,
    due_date: payload.dueDate || null,
    status: payload.status,
    completed: payload.status === "done",
    tags: payload.tags ? payload.tags.split(",").map((tag) => tag.trim()).filter(Boolean) : []
  };

  if (id) {
    await supabase.from("tasks").update(values as never).eq("id", id).eq("user_id", user.id);
  } else {
    await supabase.from("tasks").insert(values as never);
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/tasks");
}

export async function toggleTask(taskId: string, completed: boolean) {
  const { supabase, user } = await requireUser();
  await supabase
    .from("tasks")
    .update(({ completed, status: completed ? "done" : "todo" } satisfies Partial<TaskInsert>) as never)
    .eq("id", taskId)
    .eq("user_id", user.id);

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/tasks");
}

export async function deleteTask(taskId: string) {
  const { supabase, user } = await requireUser();
  await supabase.from("tasks").delete().eq("id", taskId).eq("user_id", user.id);
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/tasks");
}

export async function upsertHabit(formData: FormData) {
  const { supabase, user } = await requireUser();
  const payload = habitSchema.parse({
    name: formData.get("name"),
    color: formData.get("color"),
    icon: formData.get("icon"),
    frequency: formData.get("frequency")
  });

  const id = formData.get("id")?.toString();
  const values: HabitInsert = {
    user_id: user.id,
    ...payload
  };

  if (id) {
    await supabase.from("habits").update(values as never).eq("id", id).eq("user_id", user.id);
  } else {
    await supabase.from("habits").insert(values as never);
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/habits");
}

export async function logHabit(habitId: string) {
  const { supabase } = await requireUser();
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date();
  end.setHours(23, 59, 59, 999);

  const { data } = await supabase
    .from("habit_logs")
    .select("id")
    .eq("habit_id", habitId)
    .gte("completed_at", start.toISOString())
    .lte("completed_at", end.toISOString())
    .limit(1);

  if (!data?.length) {
    const values: HabitLogInsert = { habit_id: habitId };
    await supabase.from("habit_logs").insert(values as never);
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/habits");
}

export async function upsertGoal(formData: FormData) {
  const { supabase, user } = await requireUser();
  const payload = goalSchema.parse({
    title: formData.get("title"),
    description: formData.get("description"),
    progress: formData.get("progress"),
    deadline: formData.get("deadline"),
    status: formData.get("status"),
    subtasks: formData.get("subtasks")
  });

  const id = formData.get("id")?.toString();
  const subtasks = (payload.subtasks || "")
    .split("\n")
    .map((subtask) => subtask.trim())
    .filter(Boolean)
    .map((title) => ({ title, completed: false }));

  const values: GoalInsert = {
    user_id: user.id,
    title: payload.title,
    description: payload.description || null,
    progress: payload.progress,
    deadline: payload.deadline || null,
    status: payload.status,
    subtasks
  };

  if (id) {
    await supabase.from("weekly_goals").update(values as never).eq("id", id).eq("user_id", user.id);
  } else {
    await supabase.from("weekly_goals").insert(values as never);
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/goals");
}

export async function upsertEvent(formData: FormData) {
  const { supabase, user } = await requireUser();
  const payload = eventSchema.parse({
    title: formData.get("title"),
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate")
  });

  const id = formData.get("id")?.toString();
  const values: EventInsert = {
    user_id: user.id,
    title: payload.title,
    start_date: payload.startDate,
    end_date: payload.endDate
  };

  if (id) {
    await supabase.from("events").update(values as never).eq("id", id).eq("user_id", user.id);
  } else {
    await supabase.from("events").insert(values as never);
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/calendar");
}
