import { HabitsBoard } from "@/components/dashboard/habits-board";
import { getDashboardSnapshot } from "@/lib/data";

export default async function HabitsPage() {
  const snapshot = await getDashboardSnapshot();

  return <HabitsBoard snapshot={snapshot} />;
}
