import type { Metadata } from "next";
import type { ReactNode } from "react";
import { createClient } from "@/lib/supabase/server";
import { AuthProvider } from "@/components/providers/auth-provider";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Productivity Hub",
  description: "Dashboard premium para tareas, habitos, calendario y objetivos semanales."
};

export default async function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  const supabase = await createClient();
  const {
    data: { session }
  } = await supabase.auth.getSession();

  return (
    <html lang="es" suppressHydrationWarning>
      <body className="font-sans">
        <AuthProvider initialSession={session}>{children}</AuthProvider>
      </body>
    </html>
  );
}
