"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { authSchema } from "@/lib/schemas";
import { createClient } from "@/lib/supabase/browser";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/form-message";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { z } from "zod";

type AuthValues = z.infer<typeof authSchema>;

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError
  } = useForm<AuthValues>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const onSubmit = handleSubmit(async (values) => {
    const supabase = createClient();

    const response =
      mode === "login"
        ? await supabase.auth.signInWithPassword(values)
        : await supabase.auth.signUp(values);

    if (response.error) {
      setError("root", { message: response.error.message });
      return;
    }

    router.push("/dashboard");
    router.refresh();
  });

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
        <FormMessage message={errors.email?.message} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Contraseña</Label>
        <Input id="password" type="password" placeholder="Mínimo 8 caracteres" {...register("password")} />
        <FormMessage message={errors.password?.message} />
      </div>
      <FormMessage message={errors.root?.message} />
      <Button className="w-full" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Procesando..." : mode === "login" ? "Entrar" : "Crear cuenta"}
      </Button>
      {mode === "login" ? (
        <p className="text-sm text-muted-foreground">
          ¿No tienes cuenta?{" "}
          <Link className="text-teal-200 transition hover:text-teal-100" href="/register">
            Regístrate
          </Link>
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">
          ¿Ya tienes cuenta?{" "}
          <Link className="text-teal-200 transition hover:text-teal-100" href="/login">
            Inicia sesión
          </Link>
        </p>
      )}
    </form>
  );
}
