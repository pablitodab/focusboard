import type { ReactNode } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function AuthShell({
  title,
  description,
  footer,
  children
}: {
  title: string;
  description: string;
  footer: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <div className="hidden rounded-[32px] border border-white/10 bg-white/[0.03] p-8 lg:flex lg:flex-col lg:justify-between">
        <div className="space-y-4">
          <p className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-teal-200">
            Productivity Hub
          </p>
          <h1 className="font-[var(--font-heading)] text-4xl font-bold text-white">
            Diseñado para foco, ritmo y claridad.
          </h1>
          <p className="max-w-md text-slate-300">
            Una capa operativa personal inspirada en Notion, Linear y Arc: limpia, veloz y hecha para revisar tu semana de un vistazo.
          </p>
        </div>
        <div className="text-sm text-slate-400">
          Accede desde cualquier dispositivo y mantén sincronizados tareas, hábitos, calendario y objetivos.
        </div>
      </div>
      <Card className="mx-auto w-full max-w-xl">
        <CardHeader>
          <CardTitle className="font-[var(--font-heading)] text-3xl">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {children}
          <div className="text-sm text-muted-foreground">{footer}</div>
        </CardContent>
      </Card>
    </>
  );
}
