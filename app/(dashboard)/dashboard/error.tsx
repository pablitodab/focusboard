"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function DashboardError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <h2 className="font-[var(--font-heading)] text-2xl font-semibold text-white">Algo salió mal</h2>
      <p className="max-w-md text-sm text-muted-foreground">
        Hubo un problema cargando el dashboard. Reintenta para recuperar el estado.
      </p>
      <Button onClick={reset}>Reintentar</Button>
    </div>
  );
}
