"use client";

import { eachDayOfInterval, endOfWeek, format, startOfWeek } from "date-fns";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { DashboardSnapshot } from "@/lib/types";

export function ProductivityChart({ snapshot }: { snapshot: DashboardSnapshot }) {
  const days = eachDayOfInterval({
    start: startOfWeek(new Date(), { weekStartsOn: 1 }),
    end: endOfWeek(new Date(), { weekStartsOn: 1 })
  });

  const data = days.map((day) => {
    const key = format(day, "yyyy-MM-dd");
    const tasks = snapshot.allTasks.filter((task) => task.completed && task.due_date?.startsWith(key)).length;
    const habits = snapshot.habitLogs.filter((log) => log.completed_at.startsWith(key)).length;

    return {
      name: format(day, "EEE"),
      tasks,
      habits
    };
  });

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis dataKey="name" stroke="rgba(226,232,240,0.6)" axisLine={false} tickLine={false} />
          <YAxis stroke="rgba(226,232,240,0.6)" axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip
            cursor={{ fill: "rgba(255,255,255,0.04)" }}
            contentStyle={{
              background: "rgba(15, 23, 42, 0.96)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16
            }}
          />
          <Bar dataKey="tasks" fill="#2dd4bf" radius={[12, 12, 0, 0]} />
          <Bar dataKey="habits" fill="#60a5fa" radius={[12, 12, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
