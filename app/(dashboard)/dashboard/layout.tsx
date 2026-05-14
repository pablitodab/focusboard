import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { RealtimeListener } from "@/components/dashboard/realtime-listener";
import { Sidebar } from "@/components/dashboard/sidebar";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="page-shell">
      <div className="grid min-h-[calc(100vh-2rem)] gap-4 lg:grid-cols-[280px_1fr]">
        <Sidebar email={user.email ?? "usuario"} />
        <div className="rounded-[28px] border border-white/10 bg-white/[0.02] p-4 sm:p-6 lg:p-8">
          <RealtimeListener />
          {children}
        </div>
      </div>
    </div>
  );
}
