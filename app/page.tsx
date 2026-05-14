import Link from "next/link";
import { ArrowRight, CalendarRange, ChartNoAxesCombined, CheckCircle2, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: CheckCircle2,
    title: "Tareas con contexto",
    description: "Organiza prioridades, fechas límite, etiquetas y progreso real de tu día."
  },
  {
    icon: Sparkles,
    title: "Hábitos con streak",
    description: "Sigue tu consistencia con heatmaps, porcentajes y estadísticas claras."
  },
  {
    icon: CalendarRange,
    title: "Calendario conectado",
    description: "Visualiza tareas, hábitos y eventos en una vista semanal o mensual."
  },
  {
    icon: ChartNoAxesCombined,
    title: "Objetivos accionables",
    description: "Convierte metas semanales en avances medibles y fáciles de revisar."
  }
];

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  return (
    <main className="page-shell flex items-center">
      <section className="relative w-full overflow-hidden rounded-[36px] border border-white/10 bg-hero-grid bg-[size:100%_100%,28px_28px,28px_28px] p-6 sm:p-10 lg:p-14">
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-teal-400/10 to-transparent" />
        <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-teal-100">
              Productivity Hub · Next.js + Supabase
            </div>
            <div className="space-y-4">
              <h1 className="max-w-3xl font-[var(--font-heading)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Tu centro personal para ejecutar mejor cada semana.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                Un dashboard premium para gestionar tareas, hábitos, calendario y objetivos semanales con una experiencia rápida, clara y preparada para producción.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href={user ? "/dashboard" : "/register"}>
                  {user ? "Abrir dashboard" : "Crear cuenta"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href={user ? "/dashboard/tasks" : "/login"}>Explorar módulos</Link>
              </Button>
            </div>
          </div>
          <div className="grid gap-4">
            {features.map((feature) => (
              <Card key={feature.title} className="bg-white/[0.03]">
                <CardContent className="flex items-start gap-4 p-5">
                  <div className="rounded-2xl bg-teal-400/10 p-3 text-teal-200">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium text-white">{feature.title}</p>
                    <p className="text-sm leading-6 text-slate-300">{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
