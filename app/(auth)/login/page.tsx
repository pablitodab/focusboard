import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";

export default function LoginPage() {
  return (
    <AuthShell
      title="Bienvenido de vuelta"
      description="Accede a tu dashboard y continúa donde lo dejaste."
      footer="La sesión se mantiene activa gracias a Supabase Auth."
    >
      <AuthForm mode="login" />
    </AuthShell>
  );
}
