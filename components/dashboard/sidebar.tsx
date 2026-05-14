"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { CalendarDays, CheckSquare, Gauge, Goal, LogOut, PanelLeftClose, PanelLeftOpen, Sparkles } from "lucide-react";
import { logout } from "@/app/(dashboard)/dashboard/actions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Resumen", icon: Gauge },
  { href: "/dashboard/tasks", label: "Tareas", icon: CheckSquare },
  { href: "/dashboard/habits", label: "Hábitos", icon: Sparkles },
  { href: "/dashboard/calendar", label: "Calendario", icon: CalendarDays },
  { href: "/dashboard/goals", label: "Objetivos", icon: Goal }
];

export function Sidebar({
  email
}: {
  email: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <aside className="glass-panel flex h-full flex-col rounded-[28px] p-4 lg:p-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <p className="font-[var(--font-heading)] text-lg font-semibold text-white">Productivity Hub</p>
          <p className="text-sm text-muted-foreground">Personal command center</p>
        </div>
        <Button variant="ghost" size="icon" className="hidden lg:inline-flex">
          <PanelLeftClose className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <PanelLeftOpen className="h-4 w-4" />
        </Button>
      </div>

      <nav className="mt-4 flex flex-1 flex-col gap-2">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition",
                active ? "bg-white/10 text-white" : "text-muted-foreground hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-3 border-t border-white/10 pt-4">
        <div className="rounded-2xl bg-white/5 p-4">
          <p className="text-sm font-medium text-white">{email}</p>
          <p className="text-xs text-muted-foreground">Sesión sincronizada con Supabase</p>
        </div>
        <Button
          className="w-full"
          variant="secondary"
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              await logout();
              router.push("/login");
              router.refresh();
            })
          }
        >
          <LogOut className="mr-2 h-4 w-4" />
          Cerrar sesión
        </Button>
      </div>
    </aside>
  );
}
