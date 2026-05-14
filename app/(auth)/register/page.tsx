import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Crea tu espacio"
      description="Empieza a organizar tareas, hábitos, calendario y objetivos semanales."
      footer="Tu cuenta se crea con email y contraseña, lista para desplegar en Vercel."
    >
      <AuthForm mode="register" />
    </AuthShell>
  );
}
