import { GoalsBoard } from "@/components/dashboard/goals-board";
import { getDashboardSnapshot } from "@/lib/data";

export default async function GoalsPage() {
  const snapshot = await getDashboardSnapshot();

  return <GoalsBoard goals={snapshot.goals} />;
}
